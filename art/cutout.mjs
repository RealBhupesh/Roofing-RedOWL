// flood-fill sky from top edge, then write alpha
import sharp from 'sharp';
const [,,src,out,w,mode]=process.argv;
const {data,info}=await sharp(src).resize(+w).removeAlpha().raw().toBuffer({resolveWithObject:true});
const W=info.width,H=info.height,N=W*H;
const isSky= mode==='hero' ? (r,g,b)=> b>95 && b-r>22 && b>g-2 : null;
const sky=new Uint8Array(N);const st=[];
for(let x=0;x<W;x++)st.push(x);
for(let y=0;y<H*0.6;y++)st.push(y*W);
while(st.length){const p=st.pop();if(sky[p])continue;const i=p*3;if(!isSky(data[i],data[i+1],data[i+2]))continue;sky[p]=1;const x=p%W,y=(p-x)/W;
 if(x>0)st.push(p-1);if(x<W-1)st.push(p+1);if(y>0)st.push(p-W);if(y<H-1)st.push(p+W)}
const a=Buffer.alloc(N);for(let i=0;i<N;i++)a[i]=sky[i]?0:255;
// erode 2px + feather
const al=await sharp(a,{raw:{width:W,height:H,channels:1}}).blur(2.2).raw().toBuffer();
const ch=al.length/N;const rgba=Buffer.alloc(N*4);
for(let i=0;i<N;i++){const v=al[i*ch];rgba[i*4]=data[i*3];rgba[i*4+1]=data[i*3+1];rgba[i*4+2]=data[i*3+2];rgba[i*4+3]=Math.max(0,Math.min(255,(v-140)*255/90))}
await sharp(rgba,{raw:{width:W,height:H,channels:4}}).png().toFile(out);
console.log(W,H,sky.reduce((s,v)=>s+v,0)/N);
