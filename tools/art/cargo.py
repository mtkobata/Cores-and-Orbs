# The cargo to rescue: one crate, on a float at sea and with its parachute on land. Run inside tools/art.
import sys,os,math
import lib
from lib import *
src=open('anime.py').read().split("import ships")[0].replace("OUTDIR='out_anime'","OUTDIR='out_cargo'")
exec(compile(src,'anime','exec'));os.makedirs('out_cargo',exist_ok=True);SLASH[0]=0;mat=cel
def crate(z=0):
    o=mat('#f07a1c',.6,.3);d=mat('#4a3140',.7,.4);w=mat('#eef2f8',.7,.3);g=mat('#7b879c',.8,.3);e=mat('#35e6ff',0,.2,8)
    box(0,0,z+.62,2.5,2.0,1.15,o,0,.1)
    for x in(-1.18,1.18):
        for y in(-.93,.93):box(x,y,z+.62,.36,.36,1.34,g,0,.07)          # corner posts
    for x in(-.62,.62):box(x,0,z+.64,.3,2.1,1.24,w,0,.05)               # straps
    box(0,0,z+1.2,.98,1.36,.14,d,0,.05)                                   # hatch
    cyl(0,0,z+1.3,.4,.16,g,'Z',bev=.03);ball(0,0,z+1.36,.27,e,(1,1,.6))    # beacon
    box(0,-1.03,z+.62,.62,.1,.62,d,0,.03);box(0,-1.09,z+.74,.36,.06,.12,e,0,.01)
    ring(0,1.14,z+.95,.2,.055,g,'Y')
def sea():
    reset();y=mat('#ffd23d',.5,.3);w=mat('#eef2f8',.6,.3)
    n=12
    for k in range(n):                                                    # float ring, two colours
        a=k*math.tau/n;m=y if k%2 else w;bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=16,radius=.5,location=(math.cos(a)*1.72,math.sin(a)*1.5,.25));q=bpy.context.object;q.scale=(.95,.95,.7);fin(q,m,0,True)
    crate(.25);shoot('cargo_sea',300,280,4.9,28,(0,.15))
def land():
    reset();o=mat('#ff8f2e',.5,.35);w=mat('#f3f6fb',.6,.35);g=mat('#c9d2e2',.6,.4)
    n=8;c=(.15,1.75);R1,R2=2.15,1.25                                       # the parachute lies behind the crate
    for k in range(n):
        a,b=k*math.tau/n,(k+1)*math.tau/n;P=lambda t,s:(c[0]+math.cos(t)*R1*s,c[1]+math.sin(t)*R2*s);m=(a+b)/2
        v=[(*c,.42),(*P(a,.62),.34),(*P(a,1),.03),(*P(m,1.07),.16),(*P(b,1),.03),(*P(b,.62),.34)];mesh([*v,*[(x,y,-.05) for x,y,_ in v]],[(0,1,2,3,4,5),(11,10,9,8,7,6)]+[(i,(i+1)%6,(i+1)%6+6,i+6) for i in range(6)],w if k%2 else o,.02)
    for x in(-1,1):
        bpy.ops.mesh.primitive_cylinder_add(radius=.035,depth=1.5,location=(x*1.25,1.2,.75),rotation=(math.pi/2-.3,0,-x*.35));fin(bpy.context.object,g,0)
    crate(0);shoot('cargo_land',320,320,5.2,28,(0,.65))
sea();land()
