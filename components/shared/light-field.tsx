"use client";

import { useEffect, useRef } from "react";

/**
 * A ribbon of evening light, ribbed like a standing-seam roof.
 * A still of the first frame (the .light-field background) shows immediately, and is all that
 * shows with reduced motion or without WebGL. The canvas fades in over it and drifts.
 */
const vertex = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const fragment = `precision highp float;
uniform vec2 size;uniform float time;
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 ramp(float x){
  vec3 sage=vec3(.36,.62,.55),cream=vec3(1.,.90,.72),amber=vec3(1.,.70,.28),coral=vec3(.97,.42,.20),rose=vec3(.91,.36,.36),rust=vec3(.50,.13,.12);
  x=clamp(x,0.,1.)*5.;
  vec3 c=mix(sage,cream,smoothstep(0.,1.,x));
  c=mix(c,amber,smoothstep(1.,2.,x));c=mix(c,coral,smoothstep(2.,3.,x));
  c=mix(c,rose,smoothstep(3.,4.,x));return mix(c,rust,smoothstep(4.,5.,x));
}
// One folded sheet: a crisp leading edge that dissolves across its width.
vec4 sheet(vec2 q,float at,float width,float phase,float tint,float t){
  float bend=.17*sin(q.x*1.7+phase+t*.50)+.06*sin(q.x*3.9-phase*1.7+t*.35);
  float w=width*(.72+.34*sin(q.x*1.25+phase*2.+t*.28));
  float d=(q.y-at-bend)/w;
  float a=smoothstep(0.,.012,d)*pow(clamp(1.-d,0.,1.),.95)*(1.-smoothstep(.55,1.,d));
  d=clamp(d,0.,1.);
  float seams=.5+.5*sin((d+.05*sin(q.x*2.+phase))*w*210.);
  vec3 c=ramp(tint-d*.42+.13*sin(q.x*1.5+phase+t*.4));
  c+=.09*pow(seams,5.)*(1.-d);
  c*=1.-.16*exp(-d*9.);
  c+=.34*exp(-d*60.);
  return vec4(c,a);
}
void main(){
  vec2 uv=gl_FragCoord.xy/size;
  vec2 p=vec2(uv.x*size.x/size.y,uv.y);
  float s=sin(.93),k=cos(.93);
  vec2 q=vec2(p.x*k+p.y*s,-p.x*s+p.y*k);
  float t=time*.32;
  vec4 o=vec4(0.);
  for(int i=0;i<4;i++){
    float f=float(i);
    vec4 l=sheet(q,-1.02+f*.19,.66-f*.05,f*1.45+.6,i==1?.92:i==2?.30:.68-f*.03,t+f*.6);
    l.a*=.97-f*.05;
    o.rgb=mix(o.rgb,l.rgb,l.a/(l.a+o.a*(1.-l.a)+1e-4));
    o.a=l.a+o.a*(1.-l.a);
  }
  o.a*=smoothstep(.0,.42,uv.y+uv.x*.25-.10);
  o.rgb+=(hash(gl_FragCoord.xy)-.5)*.012;
  gl_FragColor=vec4(clamp(o.rgb,0.,1.)*o.a,o.a);
}`;

const FIRST_FRAME = 4;

export function LightField({ className = "" }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let stop: (() => void) | undefined;
    const begin = () => { stop = start(canvas.current); };
    // The still is already on screen, so compiling shaders can wait until the page has settled.
    const idle = "requestIdleCallback" in window ? requestIdleCallback(begin) : undefined;
    const timer = idle === undefined ? setTimeout(begin, 600) : undefined;
    return () => {
      if (idle !== undefined) cancelIdleCallback(idle);
      clearTimeout(timer);
      stop?.();
    };
  }, []);

  return <div className={`light-field ${className}`} aria-hidden="true"><canvas ref={canvas} /></div>;
}

function start(el: HTMLCanvasElement | null) {
  if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const gl = el.getContext("webgl", { alpha: true, antialias: false, powerPreference: "low-power" });
  if (!gl) return;

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const size = gl.getUniformLocation(program, "size");
  const time = gl.getUniformLocation(program, "time");

  const fit = () => {
    const scale = Math.min(window.devicePixelRatio, 1.5, 1600 / el.clientWidth);
    el.width = Math.round(el.clientWidth * scale);
    el.height = Math.round(el.clientHeight * scale);
    gl.viewport(0, 0, el.width, el.height);
  };
  let frame = 0, last = 0, elapsed = FIRST_FRAME, visible = false;
  const draw = (now: number) => {
    frame = visible && !document.hidden ? requestAnimationFrame(draw) : 0;
    if (now - last < 30) return; // about 30 frames a second is plenty for slow light
    elapsed += last ? Math.min(now - last, 100) / 1000 : 0;
    last = now;
    gl.uniform2f(size, el.width, el.height);
    gl.uniform1f(time, elapsed);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    el.dataset.ready = "";
  };
  const wake = () => { if (!frame && visible && !document.hidden) { last = 0; frame = requestAnimationFrame(draw); } };
  const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); });
  const resized = new ResizeObserver(fit);
  fit();
  seen.observe(el);
  resized.observe(el);
  document.addEventListener("visibilitychange", wake);
  return () => {
    cancelAnimationFrame(frame);
    seen.disconnect();
    resized.disconnect();
    document.removeEventListener("visibilitychange", wake);
  };
}
