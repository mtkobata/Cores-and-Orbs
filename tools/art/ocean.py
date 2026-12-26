"""Paints the ocean stage: art/world/ocean.webp (loops top to bottom) and three clouds.
Run from the repo root: python3 tools/art/ocean.py   Needs numpy, opencv, pillow."""
import numpy as np, cv2
from PIL import Image
W,H=720,2800
R=np.random.default_rng(11)
def noise(s,ax=1.0,w=W,h=H):
    pad=int(s*4); n=R.standard_normal((h,w+2*pad)).astype(np.float32)
    n=np.concatenate([n[-pad*2:],n,n[:pad*2]],0) if pad*2<h else np.concatenate([n]*3,0)
    top=(n.shape[0]-h)//2
    n=cv2.GaussianBlur(n,(0,0),s*ax,sigmaY=s)[top:top+h,pad:pad+w]
    return (n-n.mean())/n.std()
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def hexc(c): return np.array([int(c[i:i+2],16) for i in(1,3,5)],np.float32)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
# --- height: a few islands, mostly at the sides so the middle stays calm
isl=[(40,220,190,150,1.0),(690,560,170,230,1.05),(250,930,85,62,.62),(-10,1230,170,210,1.0),(610,1480,120,92,.8),(735,1900,200,190,1.0),
     (120,1960,95,75,.7),(20,2420,210,170,1.05),(440,2300,60,46,.5),(640,2620,130,85,.75)]
h=np.full((H,W),-.62,np.float32)
for x,y,rx,ry,a in isl:
    dy=(yy-y+H/2)%H-H/2
    h+=1.55*a*np.exp(-(((xx-x)/rx)**2+(dy/ry)**2)*.95)
h+=.17*noise(46)+.085*noise(20)+.045*noise(9)+.018*noise(4)
# --- sea
sea=h+.05*noise(70)
col=np.empty((H,W,3),np.float32)
def lay(c,m): 
    global col; col=col*(1-m[...,None])+hexc(c)*m[...,None]
col[:]=hexc('#0d3a66'); big=noise(120)
lay('#0a2c54',ss(-.1,1.2,big)); lay('#125080',ss(.5,1.6,-big)*.8)
for a,c in((-.44,'#14608c'),(-.30,'#1b7f9f'),(-.17,'#2ea3ae'),(-.075,'#5cc7bd')): lay(c,ss(a-.012,a+.012,sea))
# wave strokes
wv=noise(3.2,5.5); lay('#7fc4dc',ss(1.55,1.85,wv)*.30*(h<-.08)); lay('#06203f',ss(1.5,1.9,-wv)*.28*(h<-.08))
# surf: two broken white lines around land
br=noise(14)
lay('#eafcff',(ss(-.040,-.030,h)*(1-ss(-.012,-.002,h))))
lay('#d6f6fb',(ss(-.105,-.099,h)*(1-ss(-.088,-.082,h)))*ss(-.2,.3,br)*.8)
# --- land
lay('#e3c88f',ss(-.006,.004,h)); lay('#cfae74',ss(.035,.045,h)*.6)
g=h+.02*noise(7)
for a,c in((.085,'#6fa84c'),(.19,'#4f8f45'),(.36,'#3c7a40')): lay(c,ss(a-.008,a+.008,g))
rock=ss(.60,.615,g); lay('#7d7a86',rock); lay('#a29fab',ss(.80,.815,g))
# cel hill shading, light from the top left
hs=cv2.GaussianBlur(np.concatenate([h[-40:],h,h[:40]]),(0,0),3)[40:-40]
gx=cv2.Sobel(hs,cv2.CV_32F,1,0,ksize=3); gy=cv2.Sobel(hs,cv2.CV_32F,0,1,ksize=3); l=(gx+gy)*9
land=ss(.08,.1,h)
col*=1-(.24*ss(.10,.16,-l)+.16*ss(.32,.40,-l))[...,None]*land[...,None]
col+= (255-col)*(.16*ss(.12,.18,l)+.10*ss(.34,.42,l))[...,None]*land[...,None]
# island shadow on the water (down and right)
sh=np.roll(np.roll(ss(.02,.05,h),14,0),9,1); sh[:, :9]=sh[:,9:10]
col*=1-.34*(cv2.GaussianBlur(sh,(0,0),3)*(h<-.004))[...,None]
# --- trees: small cel puffs, back to front
big3=np.concatenate([col,col,col],0).clip(0,255).astype(np.uint8).copy()
hh=np.concatenate([h,h,h],0)
def dot(im,x,y,r,c): cv2.circle(im,(int(x*8),int(y*8)),int(r*8),tuple(int(v) for v in c),-1,cv2.LINE_AA,3)
pts=[]
tn=noise(16)
while len(pts)<1500:
    x,y=R.uniform(0,W),R.uniform(0,H); v=h[int(y),int(x)]
    if .11<v<.60 and tn[int(y),int(x)]>-.15 and R.random()<.8: pts.append((x,y,R.uniform(6.5,12),R.random()))
pts.sort(key=lambda p:p[1])
for x,y,r,q in pts:
    base=[hexc('#2f6f3c'),hexc('#3b8242'),hexc('#2a6340')][int(q*3)]
    for oy in(0,H,2*H):
        Y=y+oy
        if Y<H-40 or Y>2*H+40: continue
        dot(big3,x+r*.45,Y+r*.6,r*1.02,hexc('#17402f')); dot(big3,x,Y,r,base*.82); dot(big3,x-r*.14,Y-r*.16,r*.8,base*1.08); dot(big3,x-r*.32,Y-r*.36,r*.38,np.minimum(255,base*1.5+12))
# --- a small outpost on two islands
def outpost(cx,cy,s=1):
    for oy in(0,H,2*H):
        X,Y=cx,cy+oy
        def rect(x,y,w,hh_,c,sh=6):
            a=(int(X+x*s),int(Y+y*s)); b=(int(X+(x+w)*s),int(Y+(y+hh_)*s))
            if sh: cv2.rectangle(big3,(a[0]+sh,a[1]+sh),(b[0]+sh,b[1]+sh),(24,44,46),-1)
            cv2.rectangle(big3,a,b,tuple(int(v) for v in hexc(c)),-1); cv2.rectangle(big3,a,b,(28,34,52),2,cv2.LINE_AA)
        rect(-58,-46,116,96,'#8d929c',0); rect(-46,-34,38,24,'#c5ccd6'); rect(-46,2,38,34,'#aab3c0'); rect(-42,6,14,26,'#d9e0e8',0)
        cv2.circle(big3,(int(X+26*s),int(Y+4*s)),int(24*s),(74,80,94),-1,cv2.LINE_AA); cv2.circle(big3,(int(X+26*s),int(Y+4*s)),int(19*s),(232,196,92),2,cv2.LINE_AA)
        for dx in(-7,7): cv2.line(big3,(int(X+(26+dx)*s),int(Y-6*s)),(int(X+(26+dx)*s),int(Y+14*s)),(232,196,92),3,cv2.LINE_AA)
        cv2.line(big3,(int(X+19*s),int(Y+4*s)),(int(X+33*s),int(Y+4*s)),(232,196,92),3,cv2.LINE_AA)
outpost(628,560); outpost(66,2425,.95)
col=big3[H:2*H].astype(np.float32)
# --- keep it quiet: darker and a little cooler so shots stay the brightest thing
gray=col.mean(2,keepdims=True); col=gray+(col-gray)*.86; col=col*np.array([.55,.60,.68],np.float32)
Image.fromarray(col.clip(0,255).astype(np.uint8)).save('art/world/ocean.webp',quality=82,method=6)
# --- clouds
for k,(cw,ch) in enumerate(((560,300),(420,250),(640,260))):
    a=np.zeros((ch,cw),np.float32); y2,x2=np.mgrid[0:ch,0:cw].astype(np.float32)
    for _ in range(26):
        px=R.normal(cw/2,cw*.17); py=R.normal(ch*.52,ch*.10); r=R.uniform(ch*.10,ch*.25)
        a=np.maximum(a,np.clip(1-np.hypot(x2-px,(y2-py)*1.15)/r,0,1))
    n=noise(16,1.3,cw,ch)*.10+noise(6,1.2,cw,ch)*.045
    f=cv2.GaussianBlur(a,(0,0),7)+n*(a>0)
    edge=np.minimum.reduce([x2,cw-x2,y2,ch-y2])/40
    al=ss(.03,.62,f)*np.clip(edge,0,1); lit=ss(.0,.5,cv2.GaussianBlur(f,(0,0),5)-np.roll(cv2.GaussianBlur(f,(0,0),5),(14,9),(0,1))+.26)
    c=hexc('#7f9cc4')*(1-lit[...,None])+hexc('#f3f8ff')*lit[...,None]
    Image.fromarray(np.dstack([c,al*235]).clip(0,255).astype(np.uint8),'RGBA').save(f'art/world/cloud{k+1}.webp',quality=80,method=6)
