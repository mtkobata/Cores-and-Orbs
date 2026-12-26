import bpy,math,random,sys,os
from mathutils import Vector
R=random.Random(7)
def hexc(h,a=1):
    h=h.lstrip('#');c=[int(h[i:i+2],16)/255 for i in(0,2,4)];return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c)+(a,)
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.device='CPU';s.cycles.samples=40;s.cycles.use_denoising=True
    s.cycles.max_bounces=5;s.render.film_transparent=True;s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA';s.view_settings.view_transform='AgX'
    try:s.view_settings.look='AgX - Punchy'
    except Exception:pass
    s.view_settings.exposure=.75
    w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;nt=w.node_tree;bg=nt.nodes.get('Background') or nt.nodes.new('ShaderNodeBackground')
    out=nt.nodes.get('World Output') or nt.nodes.new('ShaderNodeOutputWorld');nt.links.new(bg.outputs[0],out.inputs[0])
    tc=nt.nodes.new('ShaderNodeTexCoord');sep=nt.nodes.new('ShaderNodeSeparateXYZ');ramp=nt.nodes.new('ShaderNodeValToRGB');nt.links.new(tc.outputs['Generated'],sep.inputs[0]);nt.links.new(sep.outputs['Y'],ramp.inputs[0]);nt.links.new(ramp.outputs[0],bg.inputs[0])
    e=ramp.color_ramp.elements;e[0].position=.0;e[0].color=hexc('#141a33');e[1].position=1;e[1].color=hexc('#dfe8ff');m=ramp.color_ramp.elements.new(.55);m.color=hexc('#3c4668');bg.inputs[1].default_value=.75
    MAT.clear()
MAT={}
def mat(col,metal=.85,rough=.32,emit=0,coat=0):
    k=(col,metal,rough,emit,coat)
    if k in MAT:return MAT[k]
    m=bpy.data.materials.new(str(k));m.use_nodes=True;b=m.node_tree.nodes.get('Principled BSDF');b.inputs['Base Color'].default_value=hexc(col);b.inputs['Metallic'].default_value=metal;b.inputs['Roughness'].default_value=rough
    if coat:b.inputs['Coat Weight'].default_value=coat
    if emit:b.inputs['Emission Color'].default_value=hexc(col);b.inputs['Emission Strength'].default_value=emit
    MAT[k]=m;return m
def fin(o,m,bev=.02,smooth=False):
    o.data.materials.clear();o.data.materials.append(m)
    if bev:
        b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=2;b.limit_method='ANGLE'
    if smooth:
        for p in o.data.polygons:p.use_smooth=True
    return o
def mesh(v,f,m,bev=.02):
    me=bpy.data.meshes.new('m');me.from_pydata(v,[],f);me.update();o=bpy.data.objects.new('o',me);bpy.context.collection.objects.link(o)
    import bmesh
    bm=bmesh.new();bm.from_mesh(me);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free()
    return fin(o,m,bev)
def prism(pts,z0,z1,m,bev=.02,taper=1,mir=False):
    """polygon seen from the camera, extruded towards it; taper<1 makes sloped armour"""
    cx=sum(p[0] for p in pts)/len(pts);cy=sum(p[1] for p in pts)/len(pts);n=len(pts)
    v=[(x,y,z0) for x,y in pts]+[(cx+(x-cx)*taper,cy+(y-cy)*taper,z1) for x,y in pts]
    f=[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]
    o=mesh(v,f,m,bev)
    if mir:mesh([(-a,b,c) for a,b,c in v],f,m,bev)
    return o
def armour(pts,z,h,m,m2,mir=False,bev=.025):
    """dark tray + coloured sloped plate + raised inner panel"""
    prism(pts,z,z+h*.5,m2,bev,1,mir);g=lambda k:(lambda cx,cy:[(cx+(x-cx)*k,cy+(y-cy)*k) for x,y in pts])(sum(p[0] for p in pts)/len(pts),sum(p[1] for p in pts)/len(pts))
    prism(g(.92),z+h*.45,z+h,m,bev,.9,mir);prism(g(.55),z+h*.9,z+h*1.18,m,bev*.7,.86,mir)
def both(fn,mir):
    fn(1)
    if mir:fn(-1)
def box(x,y,z,sx,sy,sz,m,rot=0,bev=.015,mir=False):
    def f(s):
        bpy.ops.mesh.primitive_cube_add(size=1,location=(x*s,y,z),rotation=(0,0,rot*s));o=bpy.context.object;o.scale=(sx,sy,sz);bpy.ops.object.transform_apply(location=False,rotation=False);fin(o,m,bev)
    both(f,mir)
def cyl(x,y,z,r,l,m,axis='Y',r2=None,mir=False,bev=.012,n=28):
    rot={'X':(0,math.pi/2,0),'Y':(math.pi/2,0,0),'Z':(0,0,0)}[axis]
    def f(s):
        bpy.ops.mesh.primitive_cone_add(vertices=n,radius1=r,radius2=r if r2 is None else r2,depth=l,location=(x*s,y,z),rotation=rot);fin(bpy.context.object,m,bev,False)
    both(f,mir)
def ball(x,y,z,r,m,sc=(1,1,1),mir=False):
    def f(s):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=24,radius=r,location=(x*s,y,z));o=bpy.context.object;o.scale=sc;fin(o,m,0,True)
    both(f,mir)
def ring(x,y,z,R_,r,m,axis='Z',mir=False,sc=(1,1,1)):
    rot={'X':(0,math.pi/2,0),'Y':(math.pi/2,0,0),'Z':(0,0,0)}[axis]
    def f(s):
        bpy.ops.mesh.primitive_torus_add(major_radius=R_,minor_radius=r,major_segments=56,minor_segments=12,location=(x*s,y,z),rotation=rot);o=bpy.context.object;o.scale=sc;fin(o,m,0,True)
    both(f,mir)
def area(loc,power,size,col='#ffffff',target=(0,0,0)):
    l=bpy.data.lights.new('l','AREA');l.energy=power;l.size=size;l.color=hexc(col)[:3];o=bpy.data.objects.new('l',l);o.location=loc;o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler();bpy.context.collection.objects.link(o)
def shoot(name,w,h,span,tilt=0,center=(0,0),samples=None):
    s=bpy.context.scene;c=bpy.data.cameras.new('c');c.type='ORTHO';c.ortho_scale=span;o=bpy.data.objects.new('c',c);d=20;t=math.radians(tilt)
    o.location=(center[0],center[1]-math.sin(t)*d,math.cos(t)*d);o.rotation_euler=(t,0,0);bpy.context.collection.objects.link(o);s.camera=o
    area((-4,5,7),900,3.5,'#fff2dc');area((6,2,5),420,3,'#8fb8ff');area((0,-7,4),260,4,'#ff8bd0')
    s.render.resolution_x=w;s.render.resolution_y=h
    if samples:s.cycles.samples=samples
    s.render.filepath=os.path.abspath('out/'+name+'.png');bpy.ops.render.render(write_still=True)
DARK='#1b2029';STEEL='#8b97a8';GUN='#3a4352'
