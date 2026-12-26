# Same models, redrawn as cel art: three flat tones, hard highlights, ink outlines.
import sys,os,math,colorsys
import lib
from lib import *
import numpy as np
from PIL import Image,ImageFilter
OUTDIR='out_anime';SLASH=[1,-.28]
def tones(h):
    r,g,b=[int(h.lstrip('#')[i:i+2],16)/255 for i in(0,2,4)];hh,s,v=colorsys.rgb_to_hsv(r,g,b)
    grey=s<.35
    base=colorsys.hsv_to_rgb(hh,min(1,s*1.12),min(1,v*1.25+.05));d=(.68-hh);d=(d+.5)%1-.5
    sh=colorsys.hsv_to_rgb((hh+d*(.5 if grey else .16))%1,min(1,s*1.1+(.22 if grey else .08)),min(1,v*1.25+.05)*.52)
    hi=tuple(c+(1-c)*.62 for c in base);return [''.join('%02x'%round(x*255) for x in c) for c in(sh,base,hi)]
def cel(col,metal=.85,rough=.32,emit=0,coat=0):
    k=(col,metal,rough,emit,coat)
    if k in MAT:return MAT[k]
    m=bpy.data.materials.new(str(k));m.use_nodes=True;nt=m.node_tree;nt.nodes.clear();N=nt.nodes.new;L=nt.links.new
    out=N('ShaderNodeOutputMaterial');em=N('ShaderNodeEmission');geo=N('ShaderNodeNewGeometry');dot=N('ShaderNodeVectorMath');dot.operation='DOT_PRODUCT'
    v=Vector((0,0,1)) if emit else Vector((-.5,.55,.67)).normalized();dot.inputs[1].default_value=v
    ramp=N('ShaderNodeValToRGB');ramp.color_ramp.interpolation='CONSTANT';L(geo.outputs['Normal'],dot.inputs[0]);val=dot.outputs['Value']
    if SLASH[0] and not emit:
        sep=N('ShaderNodeSeparateXYZ');L(geo.outputs['Position'],sep.inputs[0]);ab=N('ShaderNodeMath');ab.operation='ABSOLUTE';L(sep.outputs['X'],ab.inputs[0])
        q=N('ShaderNodeMath');q.operation='MULTIPLY_ADD';L(ab.outputs[0],q.inputs[0]);q.inputs[1].default_value=.55;L(sep.outputs['Y'],q.inputs[2])
        lt=N('ShaderNodeMath');lt.operation='LESS_THAN' if SLASH[0]>0 else 'GREATER_THAN';L(q.outputs[0],lt.inputs[0]);lt.inputs[1].default_value=SLASH[1]
        r=N('ShaderNodeMath');r.operation='MULTIPLY_ADD';L(lt.outputs[0],r.inputs[0]);r.inputs[1].default_value=-.2;L(val,r.inputs[2]);val=r.outputs[0]
    L(val,ramp.inputs[0]);L(ramp.outputs[0],em.inputs[0]);L(em.outputs[0],out.inputs[0])
    sh,ba,hi=tones(col);e=ramp.color_ramp.elements
    if emit:e[0].position=0;e[0].color=hexc(ba);e[1].position=.72;e[1].color=hexc('ffffff')
    else:
        e[0].position=0;e[0].color=hexc(sh);e[1].position=.5;e[1].color=hexc(ba);x=e.new(.93 if metal<.95 else .86);x.color=hexc(hi)
    MAT[k]=m;return m
def normal_mat():
    m=bpy.data.materials.new('N');m.use_nodes=True;nt=m.node_tree;nt.nodes.clear();N=nt.nodes.new;L=nt.links.new
    out=N('ShaderNodeOutputMaterial');em=N('ShaderNodeEmission');geo=N('ShaderNodeNewGeometry');a=N('ShaderNodeVectorMath');a.operation='MULTIPLY_ADD';a.inputs[1].default_value=(.5,.5,.5);a.inputs[2].default_value=(.5,.5,.5)
    L(geo.outputs['Normal'],a.inputs[0]);L(a.outputs[0],em.inputs[0]);L(em.outputs[0],out.inputs[0]);return m
def shoot(name,w,h,span,tilt=0,center=(0,0),samples=None):
    s=bpy.context.scene;c=bpy.data.cameras.new('c');c.type='ORTHO';c.ortho_scale=span;o=bpy.data.objects.new('c',c);t=math.radians(tilt)
    o.location=(center[0],center[1]-math.sin(t)*20,math.cos(t)*20);o.rotation_euler=(t,0,0);bpy.context.collection.objects.link(o);s.camera=o
    s.view_settings.view_transform='Standard';s.view_settings.exposure=0;s.cycles.use_denoising=False;s.cycles.samples=24;s.cycles.max_bounces=0
    try:s.view_settings.look='None'
    except Exception:pass
    s.render.resolution_x=w*2;s.render.resolution_y=h*2;a=os.path.abspath('/tmp/a.png');b=os.path.abspath('/tmp/b.png')
    s.render.filepath=a;bpy.ops.render.render(write_still=True);s.view_layers[0].material_override=normal_mat();s.view_settings.view_transform='Raw';s.render.filepath=b;bpy.ops.render.render(write_still=True)
    A=Image.open(a).convert('RGBA');n=np.asarray(Image.open(b).convert('RGBA')).astype(float)/255;al=n[...,3];q=n[...,:3]*al[...,None];q=np.stack([np.asarray(Image.fromarray((q[...,i]*255).astype('uint8')).filter(ImageFilter.MedianFilter(5))).astype(float)/255 for i in range(3)],-1)
    d=lambda x,ax,k=2:np.abs(np.roll(x,k,ax)-np.roll(x,-k,ax));e=(d(q,0).sum(-1)+d(q,1).sum(-1))>.7
    ink=Image.fromarray((e*255).astype('uint8')).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(.8))
    sil=Image.fromarray(((al>.4)*255).astype('uint8'));big=sil.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(.9))
    INK=(18,14,38);base=Image.new('RGBA',A.size,INK+(0,));base.putalpha(big);base.alpha_composite(A);line=Image.new('RGBA',A.size,INK+(0,));line.putalpha(Image.fromarray((np.asarray(ink)*.92*(al>.2)).astype('uint8')));base.alpha_composite(line)
    base.resize((w,h),Image.LANCZOS).save(f'{OUTDIR}/{name}.png')
lib.mat=cel;lib.shoot=shoot
import ships
for M in(ships,):M.mat=cel;M.shoot=shoot
for l in range(1,7):ships.ship(l)
src=open('rest.py').read().replace("globals()[sys.argv[1]]()","")
ns={};exec(compile(src,'rest','exec'),ns);ns['mat']=cel;ns['shoot']=shoot;SLASH[:]=[-1,1.0];ns['enemies']();SLASH[0]=0;ns['boss']();ns['icons']()
