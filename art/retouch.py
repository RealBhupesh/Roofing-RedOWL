import bpy,numpy as np,sys
# Retouch: fill each vent by interpolating along the siding direction between clean pixels on both sides.
im=bpy.data.images.load(sys.argv[1]);W,H=im.size
a=np.array(im.pixels[:],dtype=np.float32).reshape(H,W,4)[::-1].copy();s=W/1600
def samp(x,y):
    x0=np.floor(x).astype(int);y0=np.floor(y).astype(int);fx=(x-x0)[...,None];fy=(y-y0)[...,None]
    g=lambda yy,xx:a[np.clip(yy,0,H-1),np.clip(xx,0,W-1),:3]
    return (g(y0,x0)*(1-fx)+g(y0,x0+1)*fx)*(1-fy)+(g(y0+1,x0)*(1-fx)+g(y0+1,x0+1)*fx)*fy
rng=np.random.default_rng(1)
for cx,cy,R in [(798,741,98),(1039,885,58)]:   # disc masks, in 1600px-wide coordinates
    cx,cy,R=cx*s,cy*s,R*s
    best=(9,)
    n=np.arange(-R*.95,R*.95,2.)
    for th in np.radians(np.arange(33,41,.05)):
        for k in np.radians(np.arange(-4,4.1,.25)):
            t=th+k*n/R;d=np.array([np.cos(th),-np.sin(th)]);p=np.array([np.sin(th),np.cos(th)])
            L=R*1.02
            px=cx+p[0]*n;py=cy+p[1]*n
            A=samp(px-np.cos(t)*L,py+np.sin(t)*L).mean(1);B=samp(px+np.cos(t)*L,py-np.sin(t)*L).mean(1)
            A=A-np.convolve(A,np.ones(41)/41,'same');B=B-np.convolve(B,np.ones(41)/41,'same')
            e=-(A*B).sum()/np.sqrt((A*A).sum()*(B*B).sum()+1e-9)
            if e<best[0]:best=(e,th,k)
    e,th,k=best;print(e,np.degrees(th),np.degrees(k))
    yy,xx=np.mgrid[int(cy-R*1.1):int(cy+R*1.1),int(cx-R*1.1):int(cx+R*1.1)].astype(float)
    dx,dy=xx-cx,yy-cy;nn=dx*np.sin(th)+dy*np.cos(th);al=dx*np.cos(th)-dy*np.sin(th)
    t=k*nn/R;nn0=nn+al*np.tan(t)   # offset of this scanline at the centre
    for _ in range(3): nn0=nn+al*np.tan(k*nn0/R)
    t=th+k*nn0/R;px=cx+np.sin(th)*nn0;py=cy+np.cos(th)*nn0;L=R*1.02
    A=samp(px-np.cos(t)*L,py+np.sin(t)*L);B=samp(px+np.cos(t)*L,py-np.sin(t)*L)
    u=np.clip((al/L+1)/2,0,1)[...,None];F=A*(1-u)+B*u+rng.normal(0,.008,A.shape[:2])[...,None]
    m=np.clip((R-np.hypot(dx,dy))/(6*s),0,1)[...,None]
    Y,X=yy.astype(int),xx.astype(int);a[Y,X,:3]=a[Y,X,:3]*(1-m)+F*m
o=bpy.data.images.new('o',W,H,alpha=True);o.colorspace_settings.name=im.colorspace_settings.name
o.pixels[:]=a[::-1].ravel();o.filepath_raw=sys.argv[2];o.file_format='PNG';o.save()
