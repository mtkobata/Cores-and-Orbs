"""Paints the desert and the night city: art/world/desert.webp and city.webp, looping top to bottom.
Run from the repo root: python3 tools/art/places.py"""
import re,sys
src=open('tools/art/ocean.py').read();exec(compile(src[:src.index('# --- height')],'ocean','exec'))
def wrap(im):return np.concatenate([im]*3,0)
def finish(im,name,mul,sat=.88):
    im=im.astype(np.float32);g=im.mean(2,keepdims=True);im=(g+(im-g)*sat)*np.array(mul,np.float32);Image.fromarray(im.clip(0,255).astype(np.uint8)).save(f'art/world/{name}.webp',quality=82,method=6)
def rgb(c):return tuple(int(v) for v in hexc(c))
def desert():
    global R;R=np.random.default_rng(23);col=np.empty((H,W,3),np.float32)
    def lay(c,m):col[:]=col*(1-m[...,None])+hexc(c)*m[...,None]
    base=noise(90);col[:]=hexc('#d3a463');lay('#c08d4e',ss(.2,1.2,base)*.8);lay('#e3bd7c',ss(.4,1.4,-base)*.7)
    # wind ripples and dunes
    w=noise(26,2.2);rip=np.sin((yy*.17+xx*.05+w*3.2));lay('#a97a42',ss(.86,.97,rip)*.42);d=noise(60,2.6);gy=cv2.Sobel(d,cv2.CV_32F,0,1,ksize=5);lay('#9c6c3a',ss(.12,.2,gy)*.55);lay('#f0d092',ss(.12,.2,-gy)*.5)
    # a dry river bed
    cx=360+130*np.sin(yy/H*2*np.pi)+45*np.sin(yy/H*6*np.pi+1);r=np.abs(xx-cx+noise(22)*13);lay('#a87d4c',1-ss(74,80,r));lay('#8f6a40',1-ss(56,60,r));cr=np.abs(noise(9));lay('#6e4f30',(1-ss(.03,.06,cr))*(1-ss(52,56,r))*.8)
    # rock mesas
    m=np.full((H,W),-.6,np.float32)
    for x,y,rx,ry,a in[(20,180,170,150,1),(700,420,150,200,1.05),(30,820,130,170,1),(690,1080,120,110,.8),(10,1430,150,130,.95),(715,1720,170,210,1.05),(60,2050,140,120,.85),(700,2360,120,130,.9),(10,2620,150,130,.95)]:
        dy=(yy-y+H/2)%H-H/2;m+=1.5*a*np.exp(-(((xx-x)/rx)**2+(dy/ry)**2)*.95)
    m+=.15*noise(40)+.08*noise(15)+.03*noise(6);sh=np.roll(np.roll(ss(.0,.03,m),24,0),15,1);sh[:,:15]=0;col[:]*=1-.42*(sh*(m<0))[...,None]
    for k,(a,c) in enumerate(((0,'#7d4a2c'),(.09,'#a9653a'),(.24,'#8f5431'),(.38,'#c47d49'),(.6,'#b06f42'),(.72,'#d79a62'))):lay(c,ss(a-.008,a+.008,m))
    edge=np.zeros_like(m)
    for a in(0,.09,.24,.38,.6):edge=np.maximum(edge,1-ss(.008,.02,np.abs(m-a)))
    lay('#3a2018',edge*.75)
    b=wrap(col.clip(0,255).astype(np.uint8)).copy()
    def dot(x,y,r,c):cv2.circle(b,(int(x*8),int(y*8)),int(r*8),rgb(c),-1,cv2.LINE_AA,3)
    for _ in range(150): # cactus and scrub
        x,y=R.uniform(0,W),R.uniform(0,H)
        if m[int(y),int(x)]>-.12:continue
        q=R.random();s=R.uniform(4,8)
        for o in(0,H,2*H):
            if q<.4:
                dot(x+3,y+o+4,s,'#5d4128');dot(x,y+o,s,'#3f7a45');dot(x-s*.3,y+o-s*.3,s*.5,'#6fb05c')
            else:dot(x+2,y+o+3,s,'#5d4128');dot(x,y+o,s*.95,'#9a6b45');dot(x-s*.3,y+o-s*.3,s*.45,'#d0a06c')
    def rect(x,y,w,h,c,sh=8):
        for o in(0,H,2*H):
            if sh:cv2.rectangle(b,(x+sh,y+o+sh),(x+w+sh,y+h+o+sh),(70,46,28),-1)
            cv2.rectangle(b,(x,y+o),(x+w,y+h+o),rgb(c),-1);cv2.rectangle(b,(x,y+o),(x+w,y+h+o),(42,28,30),2,cv2.LINE_AA)
    def base_(x,y): # outpost
        rect(x,y,130,96,'#8d8a80',0);rect(x+10,y+12,46,30,'#c9c0ac');rect(x+10,y+54,46,30,'#b0a48c');rect(x+16,y+60,16,18,'#e6dcc2',0)
        for o in(0,H,2*H):cv2.circle(b,(x+94,y+o+48),27,(74,72,74),-1,cv2.LINE_AA);cv2.circle(b,(x+94,y+o+48),21,(236,196,92),2,cv2.LINE_AA);cv2.line(b,(x+86,y+o+38),(x+86,y+o+58),(236,196,92),3);cv2.line(b,(x+102,y+o+38),(x+102,y+o+58),(236,196,92),3);cv2.line(b,(x+86,y+o+48),(x+102,y+o+48),(236,196,92),3)
    base_(40,1090);base_(560,2030)
    for x,y in((520,760),(120,2330)): # ruins
        for k in range(5):rect(x+int(math_cos(k)*46),y+int(math_sin(k)*46),18,18,'#cbb58c',5)
    finish(b[H:2*H],'desert',(.62,.58,.56))
import math
math_cos=lambda k:math.cos(k*math.tau/5);math_sin=lambda k:math.sin(k*math.tau/5)
def city():
    global R;R=np.random.default_rng(41);b=np.empty((H,W,3),np.uint8);b[:]=rgb('#141a33')
    def rect(x,y,w,h,c,line=None,sh=0):
        for o in(-H,0,H):
            if y+o>H+60 or y+h+o<-60:continue
            if sh:cv2.rectangle(b,(x+sh,y+o+sh),(x+w+sh,y+h+o+sh),(7,9,22),-1)
            cv2.rectangle(b,(x,y+o),(x+w,y+h+o),rgb(c),-1)
            if line:cv2.rectangle(b,(x,y+o),(x+w,y+h+o),rgb(line),2,cv2.LINE_AA)
    # the river is the calm middle; streets run across on bridges
    cx=360+70*np.sin(yy/H*2*np.pi)+22*np.sin(yy/H*6*np.pi);r=np.abs(xx-cx);f=b.astype(np.float32)
    def lay(c,m):f[:]=f*(1-m[...,None])+hexc(c)*m[...,None]
    lay('#2b3560',1-ss(126,129,r));lay('#0b2350',1-ss(114,117,r));wv=noise(3.4,5);lay('#2f6fb0',ss(1.4,1.75,wv)*(1-ss(110,114,r))*.45);lay('#ff4fa8',ss(1.5,1.8,noise(3.2,7))*ss(70,108,r)*(1-ss(110,114,r))*.5);lay('#ffc24a',ss(1.6,1.9,noise(3.2,7))*ss(76,108,r)*(1-ss(110,114,r))*.5);b[:]=f.clip(0,255).astype(np.uint8)
    pitch=280;streets=[k*pitch+20 for k in range(H//pitch)];glow=np.zeros((H,W,3),np.float32)
    def light(x,y,rad,c):
        for o in(-H,0,H):
            if -rad<y+o<H+rad:cv2.circle(glow,(int(x),int(y+o)),int(rad),tuple(float(v) for v in hexc(c)),-1)
    def mid(y):return 360+70*math.sin(y/H*math.tau)+22*math.sin(y/H*3*math.tau)
    for x in(96,624):rect(x-17,0,34,H,'#0c1024')
    for x in(96,624):
        for y in range(0,H,40):rect(x-1,y,2,18,'#8a7a4a')
        for y in range(10,H,70):
            up=R.random()<.5;c='#ff5a4a' if up else '#fff0c0';rect(x+(6 if up else -11),y+int(R.integers(0,30)),5,9,c);light(x+(8 if up else -8),y+14,13,c)
    for y in streets:
        rect(0,y-20,W,40,'#0c1024');m_=int(mid(y));rect(m_-130,y-24,260,48,'#39456e','#5d6ca0',9);rect(m_-130,y-15,260,30,'#1a2040')
        for x in range(0,W,40):rect(x,y-1,18,2,'#8a7a4a')
        for x in range(20,W,90):light(x,y,20,'#ffb84a')
    pal=['#28315a','#313a68','#232b50','#3a3f6e','#2b2f55']
    for k,y0 in enumerate(streets):
        for side in(0,1,2,3):
            y=y0+26
            while y<y0+pitch-52:
                h=int(R.integers(54,110));h=min(h,y0+pitch-26-y);c=mid(y+h/2)
                x0,x1=[(0,76),(116,int(c)-136),(int(c)+136,604),(644,W)][side]
                if x1-x0>26 and h>26:
                    q=pal[int(R.integers(0,5))];rect(x0+3,y,x1-x0-6,h-8,q,'#0a0d20',10);rect(x0+9,y+6,x1-x0-18,h-20,'#%02x%02x%02x'%tuple(int(min(255,v*1.22)) for v in hexc(q)))
                    for wx in range(x0+15,x1-16,11):
                        for wy in range(y+12,y+h-20,12):
                            z=R.random()
                            if z<.34:rect(wx,wy,5,6,['#ffd98a','#ffc24a','#9fd8ff'][int(z*30)%3])
                    z=R.random()
                    if z<.24:
                        n=['#ff3da0','#38f0ff','#d8ff35'][int(R.integers(0,3))];rect(x0+8,y+5,x1-x0-16,h-18,q,n);light((x0+x1)/2,y+h/2,46,n)
                    elif z<.42:rect(x0+16,y+14,14,14,'#8fa3c8','#0a0d20',4)
                y+=h
    g=cv2.GaussianBlur(np.concatenate([glow[-120:],glow,glow[:120]],0),(0,0),16)[120:-120];f=b.astype(np.float32)+g*.42
    finish(f,'city',(.74,.74,.82),1)
for f in(sys.argv[1:] or ['desert','city']):globals()[f]()
