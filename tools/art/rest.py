from lib import *
import sys
def P():return dict(d=mat(DARK,.9,.42),g=mat(GUN,1,.35),s=mat(STEEL,1,.22))
def enemies():
    p=P();
    reset();p=P();c=mat('#8a2be2',.6,.3,0,.5) # drone
    ball(0,0,.1,.8,c,(1,1,.45));ring(0,0,.12,.82,.09,p['d']);ring(0,0,.3,.5,.05,p['s']);ball(0,0,.32,.3,mat('#ff4dd2',0,.2,7),(1,1,.6))
    for k in range(3):
        a=math.pi/2+k*2*math.pi/3+math.pi;box(math.cos(a)*1.02,math.sin(a)*1.02,.08,.5,.24,.2,p['g'],a)
    shoot('enemy1',200,200,2.9)
    reset();p=P();c=mat('#c2255c',.6,.3,0,.5);a=mat('#ffd3e2',.7,.3) # dart, nose down
    prism([(0,-1.5),(.3,-.4),(.26,.9),(-.26,.9),(-.3,-.4)],0,.45,c,.03,.75);armour([(.26,.1),(1.35,.95),(1.2,1.25),(.26,.85)],.02,.26,c,p['d'],True)
    prism([(1.2,.2),(1.36,.9),(1.3,1.45),(1.12,1.1)],.05,.4,a,.02,.8,True);ball(0,-.25,.42,.2,mat('#ff4d6d',0,.2,7),(1,1.4,.6));engine_(0,1.0,p)
    shoot('enemy2',240,240,3.5)
    reset();p=P();c=mat('#5b3a1e',.8,.35,0,.3);c2=mat('#e08a2c',.7,.3,0,.4) # gunship
    prism([(-.7,-1.1),(.7,-1.1),(1.0,.1),(.65,1.3),(-.65,1.3),(-1.0,.1)],0,.45,p['d'],.04);prism([(-.55,-.85),(.55,-.85),(.8,.1),(.5,1.05),(-.5,1.05),(-.8,.1)],.4,.75,c2,.04,.85)
    armour([(.95,-.3),(1.7,-.75),(1.9,.2),(1.55,.95),(.95,.7)],.05,.4,c,p['d'],True)
    cyl(1.35,-.85,.4,.13,1.0,p['g'],mir=True);cyl(1.35,-1.35,.4,.17,.16,p['s'],mir=True)
    ball(0,-.1,.78,.34,mat('#ffb21f',0,.2,7),(1,1,.55));ring(0,-.1,.78,.44,.07,p['s'])
    for k in range(3):box(0,.5+k*.16,.76,.55,.06,.06,p['d'])
    shoot('enemy3',340,300,4.3)
def engine_(x,y,p):cyl(x,y,.2,.2,.35,p['g']);cyl(x,y+.2,.2,.15,.06,mat('#ff9bd6',0,.3,8))
def tentacle(side,pts,m,m2,r0=.34,r1=.14):
    n=22
    def at(t):
        # Catmull-Rom through the points
        q=t*(len(pts)-1);i=min(int(q),len(pts)-2);f=q-i;g=lambda k:Vector(pts[max(0,min(len(pts)-1,k))]);a,b,c,d=g(i-1),g(i),g(i+1),g(i+2)
        return .5*((2*b)+(c-a)*f+(2*a-5*b+4*c-d)*f*f+(3*b-a-3*c+d)*f**3)
    for k in range(n):
        t=k/(n-1);v=at(t);r=r0+(r1-r0)*t;ball(v.x*side,v.y,v.z,r,m if k%2 else m2,(1,1,.9))
        if k%2:ring(v.x*side,v.y,v.z+r*.35,r*.62,r*.12,mat('#ffb21f',.9,.25))
    return at(1)
def boss(dead=False):
    reset();p=P();teal=mat('#0d8f97',.55,.28,0,.7);dk=mat('#07444d',.7,.35,0,.4);cop=mat('#d9772b',.95,.25);eye=mat('#ffd21f',0,.2,8);glow=mat('#ff3d7f',0,.2,8)
    # hull it stands in
    ball(0,-2.35,-.6,2.15,p['g'],(1.15,.42,.6));ring(0,-1.85,-.3,2.1,.16,p['s'],sc=(1.1,.36,1));ring(0,-2.05,-.35,2.2,.1,cop,sc=(1.1,.36,1))
    for x in(-1.5,-.75,0,.75,1.5):ball(x,-2.55-(.12 if abs(x)<1 else 0),.55-.1*abs(x),.13,glow)
    # back tentacles
    for s in(1,-1):
        tentacle(s,[(1.0,-1.2,-.5),(2.0,-1.7,-.4),(2.9,-1.2,-.2),(3.0,-.4,0)],dk,teal,.3,.12);tentacle(s,[(1.1,.2,-.6),(2.1,1.0,-.5),(2.5,2.0,-.4),(2.0,2.6,-.2)],dk,teal,.28,.1)
    # head
    ball(0,.75,0,1.62,teal,(1,1.18,.8));ball(0,-.75,.05,1.35,dk,(1.1,.72,.75))
    for x in(-.75,-.38,0,.38,.75):box(x,1.62-abs(x)*.35,1.0-abs(x)*.35,.1,1.1,.12,cop,-x*.28)
    ring(0,.2,.35,1.5,.13,cop,sc=(1.04,.5,1))
    # brow plates + eyes
    prism([(.12,.35),(1.35,.85),(1.45,.5),(.2,-.02)],1.0,1.35,p['g'],.04,.85,True)
    ball(.62,-.05,.98,.4,p['d'],(1.15,.9,.5),True);ball(.62,-.07,1.12,.27,eye,(1.2,.8,.5),True);ring(.62,-.05,1.05,.43,.07,p['s'],mir=True,sc=(1.15,.9,1))
    # chest cannon (big beam) + twin lasers
    cyl(0,-1.0,1.0,.46,.5,p['g'],'Z');ring(0,-1.0,1.25,.46,.09,cop);ball(0,-1.0,1.2,.33,glow,(1,1,.6))
    cyl(.95,-1.05,.95,.22,.5,p['g'],'Z',mir=True);ring(.95,-1.05,1.2,.22,.05,p['s'],mir=True);ball(.95,-1.05,1.18,.14,glow,mir=True)
    for k in range(5):box(-.4+k*.2,-.52,1.02,.09,.24,.2,p['s'])
    # antennae
    for s in(1,-1):
        cyl(.75*s,2.75,.1,.05,.9,p['s'],'Y');ball(.75*s,3.25,.1,.16,eye)
    shoot('boss',860,760,7.6,tilt=0,center=(0,.15),samples=48)
    # separate arm holding an orb (mirrored in the game)
    reset();p=P();teal=mat('#0d8f97',.55,.28,0,.7);dk=mat('#07444d',.7,.35,0,.4);cop=mat('#d9772b',.95,.25)
    e=tentacle(1,[(0,0,0),(.7,.5,.2),(1.4,.2,.4),(1.75,-.5,.5),(1.7,-1.0,.6)],teal,dk,.4,.2)
    ball(1.75,-1.65,.6,.55,mat('#ff3d7f',0,.15,3.5));ring(1.75,-1.65,.65,.6,.08,cop);ring(1.75,-1.65,.65,.6,.06,p['s'],'X')
    for a in(-.9,0,.9):
        x=1.75+math.sin(a)*.62;y=-1.62+math.cos(a)*.55;box(x,y,.95,.16,.5,.18,cop,-a)
    shoot('bossarm',360,420,3.6,center=(1.1,-.85))
def hangar():
    reset();p=P();y=mat('#caa12c',.9,.35);dk=mat('#15181f',.85,.5);p2=mat('#2a2f3a',.9,.45)
    for i in range(-3,4):
        for j in range(-5,6):box(i*1.6+(.8 if j%2 else 0),j*1.4,-.3,1.5,1.3,.15+.06*((i*7+j*3)%3),dk if (i+j)%2 else p2,0,.04)
    cyl(0,0,-.05,3.0,.35,p2,'Z',bev=.06,n=64);ring(0,0,.15,2.95,.12,y);ring(0,0,.17,2.3,.05,mat('#ffb21f',0,.3,5));ring(0,0,.17,1.2,.04,mat('#ffb21f',0,.3,4))
    for k in range(12):
        a=k*math.pi/6;box(math.cos(a)*2.63,math.sin(a)*2.63,.16,.36,.16,.1,y,a,.02)
    for s in(1,-1):
        for yy in(3.9,-3.9):
            cyl(s*1.2,yy,0,.14,3.2,p['g'],'Y');box(s*3.2,yy*.55,.2,.5,1.6,.5,p2,0,.06);box(s*3.2,yy*.55,.5,.12,1.2,.06,mat('#ffb21f',0,.3,4))
    bpy.context.scene.render.film_transparent=False;shoot('hangar',540,960,13.2,samples=32)
def icons():
    def tile(n,fn):
        reset();fn(P());shoot(n,150,150,3.0,tilt=22,samples=32)
    def coin(p):cyl(0,0,0,1.05,.25,mat('#ffb21f',1,.22),'Z',bev=.05,n=48);ring(0,0,.14,.82,.07,mat('#ffe08a',1,.2));prism([(0,.5),(.45,0),(0,-.5),(-.45,0)],.1,.3,mat('#ffe08a',1,.2),.03,.8)
    def gem(p):
        pts=[(math.cos(k*math.pi/3+.52)*1.0,math.sin(k*math.pi/3+.52)*1.0) for k in range(6)];m=mat('#1fd6ff',.35,.06,.35,1);prism(pts,-.3,.55,m,.02,.55)
    def cannon(p):
        box(0,-.45,.1,1.1,.9,.6,mat('#c2322a',.6,.3,0,.4),0,.08)
        for x in(-.3,.3):cyl(x,.5,.2,.17,1.3,p['g']);cyl(x,1.1,.2,.22,.2,p['s'])
    def missile(p):
        for x in(-.45,.45):cyl(x,-.1,.1,.26,1.5,mat('#dfe6ef',.6,.3));cyl(x,.9,.1,.26,.6,mat('#e0261b',.5,.3),r2=.02) if 0 else ball(x,.68,.1,.26,mat('#e0261b',.5,.3),(1,2,1));box(x,-.8,.1,.8,.3,.08,mat('#e0261b',.5,.3))
    def shieldi(p):
        q=[(0,1.1),(.95,.75),(.9,-.2),(0,-1.15),(-.9,-.2),(-.95,.75)];prism(q,0,.25,p['s'],.05);prism([(x*.78,y*.78) for x,y in q],.2,.45,mat('#2f6df0',.6,.2,0,.8),.04,.85)
    def eng(p):cyl(0,0,.0,.85,.6,p['g'],'Z',bev=.05,n=40);ring(0,0,.32,.8,.12,p['s']);ball(0,0,.25,.5,mat('#4fe3ff',0,.2,6),(1,1,.5));[box(math.cos(k*.785)*.64,math.sin(k*.785)*.64,.34,.3,.08,.1,mat('#ffb21f',.9,.3),k*.785) for k in range(8)]
    for n,f in dict(coin=coin,gem=gem,cannon=cannon,missile=missile,shield=shieldi,engine=eng).items():tile('icon_'+n,f)
globals()[sys.argv[1]]()
