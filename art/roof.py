"""Renders the roof-anatomy layers and material studies used on the site.
   python roof.py <outdir> <width> <samples> [names...]   (needs the `bpy` module)"""
import bpy,sys,math,random
from mathutils import Matrix,Vector
out,W,SPP=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);want=sys.argv[4:]
PITCH=math.atan(6/12)
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene;s.render.engine='CYCLES'
    p=bpy.context.preferences.addons['cycles'].preferences
    try:
        p.compute_device_type='METAL';p.get_devices()
        for d in p.devices:d.use=True
        s.cycles.device='GPU'
    except Exception as e:print('cpu',e)
    s.cycles.samples=SPP;s.cycles.use_denoising=True
    s.render.film_transparent=True;s.view_settings.view_transform='AgX';s.view_settings.look='AgX - High Contrast'
    s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA'
    w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True
    b=w.node_tree.nodes.get('Background') or w.node_tree.nodes.new('ShaderNodeBackground')
    b.inputs[0].default_value=(.62,.74,.80,1);b.inputs[1].default_value=.42
    def sun(rot,e,c,a):
        l=bpy.data.lights.new('s','SUN');l.energy=e;l.color=c;l.angle=a
        o=bpy.data.objects.new('s',l);o.rotation_euler=[math.radians(v) for v in rot];s.collection.objects.link(o)
    sun((58,0,-62),3.7,(1,.78,.56),.03)
    sun((35,0,60),.5,(.7,.85,1),.6)
    return s
def mat(name,col,rough=.85,metal=0,noise=40,nstr=.25,bump=.3,stretch=(1,1,1),var=.25):
    m=bpy.data.materials.new(name);m.use_nodes=True;n=m.node_tree;N=n.nodes;L=n.links
    p=next(x for x in N if x.type=='BSDF_PRINCIPLED')
    p.inputs['Roughness'].default_value=rough;p.inputs['Metallic'].default_value=metal
    tc=N.new('ShaderNodeTexCoord');mp=N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=stretch
    oi=N.new('ShaderNodeObjectInfo');ns=N.new('ShaderNodeTexNoise');ns.inputs['Scale'].default_value=noise;ns.inputs['Detail'].default_value=8
    L.new(tc.outputs['Object'],mp.inputs[0]);L.new(mp.outputs[0],ns.inputs['Vector'])
    # value = 1 + noise*nstr + per-object random*var
    a=N.new('ShaderNodeMapRange');a.inputs[3].default_value=1-nstr;a.inputs[4].default_value=1+nstr;a.inputs[1].default_value=.3;a.inputs[2].default_value=.7
    L.new(ns.outputs[0],a.inputs[0])
    r=N.new('ShaderNodeMapRange');r.inputs[3].default_value=1-var;r.inputs[4].default_value=1+var;L.new(oi.outputs['Random'],r.inputs[0])
    mu=N.new('ShaderNodeMath');mu.operation='MULTIPLY';L.new(a.outputs[0],mu.inputs[0]);L.new(r.outputs[0],mu.inputs[1])
    h=N.new('ShaderNodeHueSaturation');h.inputs['Color'].default_value=(*col,1);L.new(mu.outputs[0],h.inputs['Value']);L.new(h.outputs[0],p.inputs['Base Color'])
    if bump:
        b=N.new('ShaderNodeBump');b.inputs['Strength'].default_value=bump;b.inputs['Distance'].default_value=.004
        L.new(ns.outputs[0],b.inputs['Height']);L.new(b.outputs[0],p.inputs['Normal'])
    return m
def box(x0,x1,y0,y1,z0,z1,m,bev=.0015,T=None,tilt=0):
    """Box in roof-plane space: x along the eave, y up the slope, z out of the roof."""
    me=bpy.data.meshes.new('b');cx,cy,cz=(x0+x1)/2,(y0+y1)/2,(z0+z1)/2
    v=[(sx*(x1-x0)/2,sy*(y1-y0)/2,sz*(z1-z0)/2) for sx in(-1,1) for sy in(-1,1) for sz in(-1,1)]
    f=[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]
    me.from_pydata(v,[],f);me.update();o=bpy.data.objects.new('b',me);me.materials.append(m)
    o.matrix_world=(T if T is not None else Matrix())@Matrix.Translation((cx,cy,cz))@Matrix.Rotation(tilt,4,'X')
    if bev:
        mo=o.modifiers.new('b','BEVEL');mo.width=bev;mo.segments=2
    bpy.context.scene.collection.objects.link(o);return o
def camera(s,target,scale,aspect,az=-38,el=33):
    c=bpy.data.cameras.new('c');c.type='ORTHO';c.ortho_scale=scale;o=bpy.data.objects.new('c',c);s.collection.objects.link(o)
    a,e=math.radians(az),math.radians(el);d=Vector((math.sin(a)*math.cos(e),-math.cos(a)*math.cos(e),math.sin(e)))
    o.location=Vector(target)+d*20;o.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler();c.clip_end=100;s.camera=o
    s.render.resolution_x=W;s.render.resolution_y=int(W/aspect)
def shingles(T,x0,x1,y0,y1,z,col,seed=1,ex=.15):
    R=random.Random(seed);ms=[mat('sh%d'%i,tuple(c*k for c in col),.93,0,170,.5,.9,var=.22) for i,k in enumerate((.7,1,1.35))]
    n=int(round((y1-y0)/ex));tl=.028
    for i in range(n):
        y=y0+i*ex;x=x0-R.random()*.1;t=tl
        while x<x1:
            w=R.uniform(.12,.30);a,b=max(x,x0),min(x+w,x1)
            thick=R.random()<.55;h=.022 if thick else .011
            yy=y if thick else y+.012
            if b-a>.02: box(a+.001,b-.001,yy,min(y+ex*1.5,y1+.02),z,z+h,R.choice(ms),.002,T,tilt=-.055)
            x+=w
def planks(T,x0,x1,y0,y1,z,ms,wr,ex,h,seed,gap=.004,jit=.012,tilt=-.07):
    R=random.Random(seed)
    for i in range(int(round((y1-y0)/ex))):
        y=y0+i*ex;x=x0-R.random()*wr[0]
        while x<x1:
            w=R.uniform(*wr);a,b=max(x,x0),min(x+w,x1)
            if b-a>.03: box(a+gap/2,b-gap/2,y-R.random()*jit,min(y+ex*1.45,y1+.02),z,z+h*R.uniform(.75,1.25),R.choice(ms),.003,T,tilt=tilt)
            x+=w
X,Y=3.2,2.3
def plane(): return Matrix.Rotation(PITCH,4,'X')
def layer(name):
    s=reset();T=plane();camera(s,(X/2,Y*math.cos(PITCH)/2,.45),4.15,1.3)
    ply=mat('ply',(.60,.40,.22),.75,0,9,.28,.15,(1,9,1),.06);raf=mat('raf',(.66,.47,.28),.7,0,7,.2,.1,(12,1,1),.1)
    if name=='1-deck':
        for i in range(6):
            x=.05+i*(X-.14)/5;box(x,x+.045,-.06,Y,-.20,-.022,raf,.003,T)
        box(0,X,-.02,.02,-.20,-.022,raf,.003,T) if 0 else None
        for j,(a,b) in enumerate([(0,1.15),(1.155,Y)]):
            for (c,d) in ([(0,1.9),(1.905,X)] if j==0 else [(0,1.0),(1.005,X)]): box(c,d,a,b,-.02,.0,ply,.002,T)
    if name=='2-shield':
        m=mat('ice',(.030,.034,.034),.55,0,60,.25,.25,var=.02);cop=mat('cop',(.80,.36,.20),.32,1,20,.12,.05,var=0)
        box(0,X,-.035,.11,.002,.008,cop,.001,T);box(0,X,-.041,-.035,-.07,.008,cop,.001,T)
        box(.34,X,-.02,.92,.010,.017,m,.002,T)
    if name=='3-underlay':
        m=mat('und',(.52,.53,.49),.8,0,120,.05,.12,var=.05);ln=mat('ln',(.50,.16,.08),.8,0,10,0,0,var=0)
        for a,b,z in((.02,.86,.019),(.78,1.62,.024),(1.54,Y,.029)):
            box(.72,X,a,b,z,z+.005,m,.001,T);box(.72,X,b-.1,b-.092,z+.005,z+.0056,ln,0,T)
    if name=='4-shingles': shingles(T,1.12,X,-.05,Y-.02,.036,(.060,.068,.070))
    if name=='5-ridge':
        R=random.Random(4);ms=[mat('r%d'%i,tuple(c*k for c in(.060,.068,.070)),.93,0,170,.5,.9,var=.15) for i,k in enumerate((.75,1,1.3))]
        B=Matrix.Translation((T@Matrix.Translation((0,Y,.062))).translation)
        n=14;w=(X-1.12)/n
        for i in range(n):
            a=1.12+i*w;b=min(a+w*1.45,X);m=ms[i%3]
            for sgn in(1,-1):
                o=box(a,b,(-.2 if sgn==1 else 0),(0 if sgn==1 else .2),.004,.017,m,.002,B@Matrix.Rotation(sgn*PITCH,4,'X'))
                o.matrix_world=o.matrix_world@Matrix.Rotation(.085,4,'Y')
    s.render.filepath=f'{out}/{name}.png';bpy.ops.render.render(write_still=True)
def study(name):
    s=reset();T=plane();S=1.5;camera(s,(S/2,S*math.cos(PITCH)/2,.34),2.12,1.15)
    ply=mat('ply',(.60,.40,.22),.75,0,9,.28,.15,(1,9,1),.06);und=mat('und',(.42,.43,.40),.85,0,120,.05,.1,var=0)
    box(0,S,0,S,-.045,-.004,ply,.003,T);box(.0,S,0,S,-.003,.002,und,.001,T)
    if name=='m-asphalt': shingles(T,0,S,-.04,S-.02,.006,(.060,.068,.070),9)
    if name in('m-metal','m-copper'):
        m=mat('mt',(.20,.235,.225) if name=='m-metal' else (.50,.235,.13),.34,.9,5,.05,.04,var=.03);n=5;w=S/n
        for i in range(n): box(i*w+.004,(i+1)*w-.004,-.05,S,.004,.010,m,.001,T)
        for i in range(n+1):
            x=min(max(i*w,.008),S-.008);box(x-.007,x+.007,-.05,S,.004,.050,m,.002,T)
    if name=='m-cedar':
        ms=[mat('c%d'%i,c,.8,0,9,.42,.9,(9,1,1),.2) for i,c in enumerate(((.42,.22,.11),(.50,.29,.15),(.34,.19,.11),(.40,.28,.19)))]
        planks(T,0,S,-.04,S-.02,.008,ms,(.08,.2),.18,.026,5,.008,.018)
    if name=='m-slate':
        ms=[mat('s%d'%i,c,.6,0,14,.2,.9,(1,1,1),.2) for i,c in enumerate(((.085,.10,.105),(.11,.12,.125),(.075,.095,.09),(.12,.11,.12)))]
        planks(T,0,S,-.04,S-.02,.008,ms,(.2,.2001),.19,.018,7,.006,.006)
    s.render.filepath=f'{out}/{name}.png';bpy.ops.render.render(write_still=True)
for n in ['1-deck','2-shield','3-underlay','4-shingles','5-ridge']:
    if not want or n in want: layer(n)
for n in ['m-asphalt','m-metal','m-copper','m-cedar','m-slate']:
    if not want or n in want: study(n)
