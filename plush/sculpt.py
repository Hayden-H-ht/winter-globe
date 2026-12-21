"""Bake the removable bakery uniform on the unmodified seated plush.
Blender 5.2: blender -b -P plush/sculpt.py -- draft
Use 'export' for GLB only, or 'studio' to save the Blender file and studio views.
"""
import bpy, math, sys, bmesh, json
from pathlib import Path
from math import sin,cos,pi,sqrt,exp,asin
from mathutils import Vector as V, Matrix
import numpy as np

ROOT=Path(__file__).resolve().parent
grasp=json.loads((ROOT/'grip.json').read_text(encoding='utf-8'))
def from_gltf(v):
    x,y,z=v
    return V((x,-z,y))
def gltf_rotation(v):
    x,y,z=v
    # Conjugate the animation's ZYX rotation by the same +90 degree X
    # change of basis used by from_gltf. Positive glTF Y maps to Blender Z.
    return (Matrix.Rotation(-z,3,'Y')@Matrix.Rotation(y,3,'Z')@Matrix.Rotation(x,3,'X')).to_quaternion()
draft='draft' in sys.argv
bpy.ops.wm.open_mainfile(filepath=str(ROOT.parent.parent/'RilakkumaStudy'/'Rilakkuma.blend'))
bpy.context.preferences.filepaths.save_version=0
sc=bpy.context.scene
bear=bpy.data.objects['Arm / 1'].parent
head=bpy.data.objects['Head assembly']
original=[o for o in bpy.data.objects if o.type=='MESH' and o.parent]
assert len(original)==210
def collection(name):
    c=bpy.data.collections.new(name);sc.collection.children.link(c);return c
outfit=collection('06   |   Café uniform')
hat=collection('07   |   Baker cap')
bread=collection('08   |   Baguette')
def rgb(code):
    def linear(u):return u/12.92 if u<.04045 else ((u+.055)/1.055)**2.4
    return tuple(linear(c/255) for c in bytes.fromhex(code))+(1,)
def cotton(label,color,rough=.84):
    mat=bpy.data.materials['Milk · brushed fleece'].copy()
    mat.name='Bakery / '+label
    bs=mat.node_tree.nodes.get('Principled BSDF')
    bs.inputs['Base Color'].default_value=mat.diffuse_color=rgb(color)
    bs.inputs['Roughness'].default_value=rough
    for n in mat.node_tree.nodes:
        if n.type=='TEX_NOISE':n.inputs['Scale'].default_value=155
        if n.type=='BUMP':n.inputs['Strength'].default_value=.36
    mat.use_backface_culling=False
    return mat
def checked_poplin():
    # The check is woven around each arm in its own UV space. Pack the fabric
    # into both the .blend and GLB so the offline viewer has no file requests.
    n=256
    v,u=np.mgrid[:n,:n].astype(float)/n
    def yarn(x):
        d=np.minimum(x%1,1-x%1)
        return np.clip((.052-d)*240,0,1)+.13*np.clip((.08-d)*350,0,1)
    warp=yarn(2*u+.005*np.sin(4*pi*v));weft=yarn(2*v+.004*np.sin(8*pi*u))
    ink=np.clip(np.maximum(warp,weft)*.939+.09*np.minimum(warp,weft),0,1)[:,:,None]
    a=np.array(rgb('FBF2DC')[:3]);b=np.array(rgb('975F41')[:3])
    noise=np.random.default_rng(423).normal(0,.03,(n,n))
    weave=1.+noise+.036*np.sin(112*pi*u)+.043*np.cos(112*pi*v)
    colors=np.ones((n,n,4),dtype=np.float32)
    colors[:,:,:3]=np.clip((a*(1-ink)+b*ink)*weave[:,:,None],0,1)
    im=bpy.data.images.new('Cocoa windowpane',width=n,height=n,alpha=False)
    im.pixels.foreach_set(colors.ravel());im.update();im.pack()
    m=cotton('Windowpane','FFF5DF')
    nt=m.node_tree
    tile=nt.nodes.new('ShaderNodeTexImage');tile.image=im;tile.location=(-420,450)
    nt.links.new(tile.outputs['Color'],nt.nodes.get('Principled BSDF').inputs['Base Color'])
    return m
check=checked_poplin()
cream=cotton('Vanilla velour','FCE5C6')
hem=cotton('Folded edge','E8CCAA')
purl=cotton('Shoemaker thread','C3946C')
thread=cotton('Flax','F9DAAA')
choc=cotton('Espresso silk','4A241B',.68)
dark=cotton('Seam','321811')
apron=cotton('Roast canvas','50291F')
mocha=cotton('Cocoa twill','6A4031')
crust=cotton('Toasted crust','C67A33')
crumb=cotton('Crumb','FFCF75')
score=cotton('Score','CD893D')
def grains(n):return [i/n for i in range(n+1)]
def rings(n):return [i*2*pi/n for i in range(n)]
def lerp(a,b,t):return a+(b-a)*t
def spline(values,t):
    u=min(max(0,t),1)*(len(values)-1);i=min(int(u),len(values)-2)
    f=u-i;p,q=values[i:i+2]
    d=(q-values[max(i-1,0)])*.5;e=(values[min(i+2,len(values)-1)]-p)*.5
    return p+f*(d+f*(3*(q-p)-2*d-e+f*(2*(p-q)+d+e)))
def shape(z):
    q=(z-.937)/.975;f=max(0,1-abs(q)**2.23)**.47
    return .728*f*(1-.166*q),.645*f*(1-.126*q),.057+.088*q
class Pieces:
    def __init__(self,name,group=outfit,parent=bear):
        self.name=name;self.group=group;self.parent=parent;self.bins={}
    def sheet(self,mat,rows,closed=False,caps=False,uv=None):
        vs,fs,coords=self.bins.setdefault(mat,([],[],[]))
        start=len(vs);w=len(rows[0]);h=len(rows)
        for j,row in enumerate(rows):
            vs.extend(row)
            if uv is not None:
                coords.extend([uv(i,j) for i in range(w)])
        for j in range(h-1):
            k=start+j*w
            for i in range(w if closed else w-1):
                a,b=k+i,k+(i+1)%w
                fs.append((a,b,b+w,a+w))
        if caps:
            fs.append(tuple(range(start+w-1,start-1,-1)))
            fs.append(tuple(range(len(vs)-w,len(vs))))
    def grid(self,mat,fn,nu,nv,uv=None):
        self.sheet(mat,[[fn(u,v) for u in grains(nu)] for v in grains(nv)],uv=uv)
    def tube(self,mat,points,r,n=8):
        ps=[V(p) for p in points]
        strip=[];d=None
        for i,p in enumerate(ps):
            t=(ps[min(i+1,len(ps)-1)]-ps[max(i-1,0)]).normalized()
            d=t.orthogonal().normalized() if d is None else (d-t*d.dot(t)).normalized()
            e=t.cross(d);radius=r(i/(len(ps)-1)) if callable(r) else r
            strip.append([p+radius*(d*cos(a)+e*sin(a)) for a in rings(n)])
        self.sheet(mat,strip,True,True)
    def oval(self,mat,p,rad,axis=Matrix.Identity(3),n=24):
        self.sheet(mat,[[V(p)+axis@V((rad[0]*cos(a)*cos(t),rad[1]*sin(a)*cos(t),rad[2]*sin(t))) for a in rings(n)]
                        for t in [-1.57+3.14*j/n for j in range(n+1)]],True,True)
    def finish(self):
        for mat,(verts,faces,uvs) in self.bins.items():
            name=self.name+' / '+mat.name.split(' / ')[-1]
            data=bpy.data.meshes.new(name);data.from_pydata(verts,[],faces);data.update()
            if uvs:
                assert len(uvs)==len(verts)
                layer=data.uv_layers.new(name='Cloth')
                for loop in data.loops:layer.data[loop.index].uv=uvs[loop.vertex_index]
            bm=bmesh.new();bm.from_mesh(data)
            bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:]);bm.to_mesh(data);bm.free()
            for f in data.polygons:f.use_smooth=True
            ob=bpy.data.objects.new(name,data);self.group.objects.link(ob);ob.parent=self.parent
            data.materials.append(mat)
            if mat in (cream,apron,choc,crust,crumb):
                add_nap(ob,.009 if mat==cream else .0065)
def stitches(ob,mat,curve,n,r):
    for i in range(n):
        ob.tube(mat,[curve((i+t)/n) for t in [.03,.365,.70]],r,5)

def add_nap(ob,length):
    # Short nap for the studio version only. It lives in the same layer as
    # its garment and follows the parent if moved in Blender.
    if 'export' in sys.argv:return
    data=ob.data;data.calc_loop_triangles();data.update()
    rng=np.random.default_rng(312+len(data.vertices))
    verts=np.array([v.co[:] for v in data.vertices])
    norms=np.array([v.normal[:] for v in data.vertices])
    tri=np.array([t.vertices[:] for t in data.loop_triangles])
    a,b,c=verts[tri[:,0]],verts[tri[:,1]],verts[tri[:,2]]
    weight=np.linalg.norm(np.cross(b-a,c-a),axis=1)
    num=int(weight.sum()*(3600 if draft else 7600))
    if not num:return
    ix=tri[rng.choice(len(tri),num,p=weight/weight.sum())]
    uv=rng.random((num,2));uv[uv.sum(axis=1)>1]=1-uv[uv.sum(axis=1)>1]
    bary=np.c_[uv,1-uv.sum(axis=1)][:,:,None]
    pos=(verts[ix]*bary).sum(axis=1)
    n=(norms[ix]*bary).sum(axis=1);n/=np.maximum(1e-7,np.linalg.norm(n,axis=1)[:,None])
    offset=length*rng.uniform(.48,1.32,(num,1))*(n+rng.normal(0,.4,(num,3)))
    strands=np.stack([pos-.001*n,pos+offset],axis=1)
    h=bpy.data.hair_curves.new(ob.name+' | velour');h.add_curves([2]*num)
    h.attributes['position'].data.foreach_set('vector',np.ascontiguousarray(strands,dtype='f').ravel())
    att=h.attributes.new('radius','FLOAT','POINT')
    att.data.foreach_set('value',np.tile(np.array([.00091,.00022],dtype='f'),num))
    hair=bpy.data.objects.new(ob.name+' | velour',h)
    ob.users_collection[0].objects.link(hair);hair.parent=ob;h.materials.append(data.materials[0]);hair.hide_set(True)


def make_cap():
    cap=Pieces('Cap',hat,head)
    # Soft peaked cap sitting between the ears. The lower seam tracks the
    # curve of the forehead while the airy six-panel crown folds above it.
    def bias(a,x,y,z):
        return V((x-.018,y-.06,z-.014*x+.067*y+.009*sin(2*a)))
    profile=[V(p) for p in [(.36,.34,.605),(.638,.536,.652),(.721,.610,.726),
          (.775,.66,.815),(.768,.644,.921),(.688,.587,1.032),(.54,.465,1.114),
          (.319,.278,1.164),(.131,.112,1.177),(.001,.001,1.18)]]
    def crown(a,v):
        x,y,z=spline(profile,v)
        seam=exp(-103*sin(3*a+.38)**2)
        puff=sin(pi*v)**.74
        groove=.022*puff*seam
        pleat=.016*puff*cos(6*a+.76)+.008*sin(13*a+.25)*exp(-((v-.27)/.14)**2)
        x+=pleat-groove;y+=pleat-groove
        return bias(a,x*sin(a),-y*cos(a),z+.008*puff*cos(6*a+.76)-groove*.73)
    cap.sheet(cream,[[crown(a,v) for a in rings(144)] for v in grains(42)],True,True)
    for i in range(6):
        a=(pi*i-.38)/3
        cap.tube(hem,[crown(a,t) for t in [lerp(.247,.94,q) for q in grains(27)]],.0043,6)
    cap.oval(cream,(-.018,-.06,1.181),(.071,.07,.031))
    # Folded, fabric-covered brim. A small dart at the centre makes the two
    # front lobes sit softly against the crown.
    def band(a,b):
        f=max(0,cos(a))
        dart=exp(-68*sin(a)**2)*f
        x=.741+.042*cos(b)
        y=.624+.062*f+.054*cos(b)-.018*dart
        return bias(a,x*sin(a),-y*cos(a),.701+.064*sin(b)-.018*f+.023*dart)
    cap.sheet(cream,[[band(a,b) for b in rings(18)] for a in [lerp(-pi,pi,q) for q in grains(128)]],True)
    def bill(u,t,h=0):
        x=(u*2-1)*.733
        q=abs(2*u-1);ridge=sqrt(max(.001,1-q*q))
        notch=.016*exp(-(x/.092)**2)
        y=-(.19+.35*ridge+t*(.272*ridge**1.3+.012)-notch)
        z=.694-.047*ridge-.062*t*ridge+.018*sin(pi*t)+notch+h
        return bias(x,x,y,z)
    cap.grid(cream,lambda u,t:bill(u,t,.024),68,9)
    cap.grid(hem,lambda u,t:bill(u,t,-.011),68,8)
    cap.tube(cream,[bill(t,1,.005) for t in grains(94)],.022,10)
    stitches(cap,hem,lambda t:bill(.054+.892*t,.854,.025),40,.0035)
    cap.finish()


def surface(a,z,h=0):
    rx,ry,cy=shape(z)
    r=.034+.022*exp(-(a/.70)**4)+h
    return V(((rx+r)*sin(a),cy-(ry+r)*cos(a),z))
def shirt():
    ob=Pieces('Shirt')
    # Cut a narrow vent for the original functioning-looking gold zipper.
    def point(u,v,h=0):
        z=.637+.944*v
        a=(2*u-1)*(pi-asin(.108/shape(z)[0]))
        z+=.012*sin(5*a)*sin(pi*v)
        return surface(a,z,h+.009*sin(12*a+.15)*exp(-((v-.14)/.24)**2)-.041*exp(-((abs(a)-1.18)/.4)**2)*exp(-(v/.109)**2))
    ob.grid(check,point,136,36,uv=lambda i,j:((i/136-.5)*15.04,j/36*3.48))
    ob.tube(hem,[point(u,0,.003) for u in grains(112)],.01)
    for u in (0,1):ob.tube(hem,[point(u,v) for v in grains(36)],.01)
    for s in (-1,1):
        sleeve=Pieces('Sleeve '+str(s))
        arm=bpy.data.objects['Arm / '+str(s)].data
        assert len(arm.vertices)==65*56
        def section(k,d,dup=False):
            ring=[v.co.copy() for v in arm.vertices[k*56:(k+1)*56]]
            p=sum(ring,V())/56
            row=[]
            for i,v in enumerate(ring):
                offset=d+.004*sin(i*5*pi/14)*sin(k/8)+.009*exp(-((k-24)/3.1)**2)
                row.append(v+(v-p).normalized()*offset)
            return row+[row[0]] if dup else row
        sleeve.sheet(check,[section(k,.029,True) for k in range(1,32)],uv=lambda i,j:(5*i/56,j/9))
        sleeve.sheet(cream,[section(k,d) for k,d in [(29,.027),(29,.042),(30,.045),(32,.044),(33,.04),(33,-.006)]],True)
        for k,mat in [(29,hem),(32,purl)]:
            sleeve.tube(mat,section(k,.044,True),.005,6)
        sleeve.finish()
    ob.finish()
def tie():
    ob=Pieces('Neckerchief')
    def collar(u,v,h=0):
        a=(2*u-1)*2.934
        z=1.348+.158*v-.042*exp(-(a/.78)**2)+.071*(1-cos(a))
        return surface(a,z,.023+.024*sin(v*pi)+.008*cos(v*pi*3)+h)
    ob.grid(choc,collar,112,13)
    ob.tube(choc,[collar(u,0) for u in grains(112)],.013)
    # A square knot and two unequal flat ends, with their tips folded under.
    for s in (-1,1):
        def flap(u,t,h=0):
            w=(.079+.044*sin(t*pi))*(1-.82*t**8)
            x=(-.066-.322*t if s<0 else .017+.071*t+.026*sin(t*2.9))+(u-.5)*2*w
            z=1.361-(.375 if s<0 else .471)*t+.053*(u-.5)*s-.046*(1-abs(2*u-1))*t**4
            if s<0:z+=.113*(.5-u)
            p=surface(asin(x/(shape(z)[0]+.052)),z,.047)
            p.y+=.014*cos(u*5.71)+h-.022*sin(t*2.8)
            return p
        ob.grid(choc,flap,16,23)
        for u in (0,1):ob.tube(choc,[flap(u,t) for t in grains(23)],.009,6)
        ob.tube(dark,[flap(t,1) for t in grains(12)],.006,6)
    ob.oval(choc,(-.026,-.613,1.346),(.142,.088,.086),Matrix.Rotation(.21,3,'Y'))
    ob.tube(choc,[(-.11+.16*t,-.674-.013*sin(pi*t),1.392-.104*t) for t in grains(12)],.016)
    ob.finish()


def half_apron():
    ob=Pieces('Half apron')
    def panel(a,v,h=0):
        c=cos(a)
        lap=exp(-abs(a/1.42)**6)
        bottom=.473+.092*exp(-((abs(a)-.89)/.66)**4)+.022*exp(-((abs(a)-1.328)/.32)**2)
        z=lerp(bottom,.821+.013*c,v)
        rx,ry,cy=shape(z)
        r=.063+.034*exp(-(a/.82)**4)+h+.004*cos(18*a)*(.63+.6*(1-v))
        topx=(rx+r)*sin(a);topy=cy-(ry+r)*c
        drape=(1-v)**1.7
        seam=.011*cos(a*16)*lap+.009*sin(9*a)
        # Cloth resting over the thighs follows a shallow squared-off arc.
        hemx=(.783+h+seam)*sin(a)*(1+.22*lap*c*c)
        hemy=.038-(.735+.24*lap+.264*lap*sin(a)**2+h+seam)*c
        return V((lerp(topx,hemx,drape),lerp(topy,hemy,drape),z))
    # The inside facing continues under the lap, covering the white patch
    # under the hem when the seated figure is viewed at eye level.
    def lining(u,v):
        a=1.08*(2*u-1)
        z=.234+.354*v+.071*(abs(a)**2)*(1-v)
        return surface(a,z,.001)
    ob.grid(apron,lining,53,11)
    ob.grid(apron,lambda u,v:panel(1.07*(2*u-1),0).lerp(lining(.5+.495*(2*u-1),.51),v),63,6)
    def angle(u):return (2*u-1)*2.99
    ob.grid(apron,lambda u,v:panel(angle(u),v),120,23)
    ob.tube(mocha,[panel(angle(t),0) for t in grains(134)],.013)
    ob.grid(mocha,lambda u,v:panel(angle(u),.81+.19*v,.009),120,5)
    for v in (.81,1):
        ob.tube(apron,[panel(angle(u),v,.011) for u in grains(108)],.009)
    for v in (.073,.895):
        stitches(ob,purl,lambda t:panel(angle(t),v,.013),93,.0037)
    # The bread-shaped embroidered R sits on the right side of the apron.
    def badge(x,y,h=.011):
        a=asin((x*.86+.092)/.93)
        lo=panel(a,0).z;hi=panel(a,1).z
        return panel(a,(.643+.825*y-lo)/(hi-lo),h)
    outline=[(-.103,-.105),(-.12,-.094),(-.12,.015),(-.151,.039),(-.15,.076),
        (-.1,.113),(-.056,.121),(0,.142),(.056,.121),(.1,.113),(.15,.076),(.151,.039),
        (.12,.015),(.12,-.094),(.103,-.105),(-.103,-.105)]
    ob.tube(thread,[badge(*spline([V(p) for p in outline],t)) for t in grains(65)],.008)
    def stroke(points,r=.009):
        ob.tube(thread,[badge(*spline([V(p) for p in points],t),h=.014) for t in grains(21)],r)
    stroke([(-.041,-.061),(-.041,.061)],.012)
    stroke([(-.063,.061),(.015,.061),(.043,.046),(.045,.017),(.024,-.001),(-.042,-.001)])
    stroke([(-.008,-.001),(.012,-.009),(.044,-.054),(.062,-.061)],.011)
    stroke([(-.063,-.061),(-.017,-.061)],.008)
    for u in [0,1]:ob.tube(apron,[panel(angle(u),v) for v in grains(16)],.012)
    ob.finish()


def make_baguette():
    ob=Pieces('Baguette',bread)
    # The inner side of the curled paw cups the heel against the chest.
    # The uncut portion rests in the palm with all three scores above it.
    anchor=from_gltf(grasp['anchor'])
    v=from_gltf(grasp['axis']).normalized()
    n=V((0,-1,0));e=v.cross(n).normalized();n=e.cross(v).normalized()
    bottom=grasp['heel'];top=grasp['tip']
    marks=[.192,.499,.813]
    def radius(t):
        u=(t-bottom)/(top-bottom)
        return .164*max(.0001,1-abs(2*u-1)**6)**.487*(1+.025*sin(10*t)+.046*(u-.5))
    def centre(t):return anchor+v*t+e*(.025*sin(t*pi*1.6))+.019*n*sin(t*pi)
    def cut(x,t):
        return min((x/.138)**2+((t-k+1.035*x)/.055)**2 for k in marks)
    def d(d2):return -.019*exp(-1.6*d2)+.004*exp(-((d2-1.38)/.56)**2)
    def skin(a,t):
        r=radius(t);x=r*sin(a)
        y=.775*r*cos(a)
        if cos(a)>0:y+=d(cut(x,t))
        return centre(t)+e*x+n*y
    ob.sheet(crust,[[skin(a,lerp(bottom,top,.5-.5*cos(pi*u))) for a in rings(64)] for u in grains(121)],True,True)
    for k in marks:
        def breadcut(a,u,h):
            x=.137*sin(a)*u*(1-.22*cos(a)**2)
            t=k-1.035*x+.055*u*cos(a)
            r=radius(t)
            return centre(t)+e*x+n*(.775*sqrt(max(0,r*r-x*x))+d(cut(x,t))+h)
        ob.sheet(crumb,[[breadcut(a,.002+.99*u,.007) for a in rings(48)] for u in grains(8)],True)
        ob.tube(score,[breadcut(t*pi*2,1.038,.005) for t in grains(50)],.0036,6)
    ob.finish()


make_cap()
shirt()
tie()
half_apron()
make_baguette()
bpy.context.view_layer.update()
bpy.ops.object.select_all(action='DESELECT')
for ob in original+list(outfit.objects)+list(hat.objects)+list(bread.objects)+[bear,head]:
    if ob.type!='CURVES':ob.select_set(True)
bpy.context.view_layer.objects.active=bear
bpy.ops.export_scene.gltf(filepath=str(ROOT/'Rilakkuma.glb'),export_format='GLB',use_selection=True,export_animations=False,export_cameras=False,export_lights=False,export_yup=True,export_texcoords=True)
bpy.ops.object.select_all(action='DESELECT')
if 'export' in sys.argv:sys.exit(0)

# Pose the studio master with the near paw opened slightly, as in the
# reference. The animated export receives the same motion in poses.js.
# The underlying meshes and the rest position of the arm remain unchanged.
def hinge(name,at,parent,items):
    joint=bpy.data.objects.new(name,None)
    outfit.objects.link(joint)
    joint.parent=parent
    joint.location=at
    joint.empty_display_size=.032
    for ob in items:
        ob.parent=joint
        ob.location-=V(at)
    return joint
origin=from_gltf(grasp['shoulder'])
pivot=hinge('Serving arm',origin,bear,[bpy.data.objects['Arm / -1']]+[o for o in outfit.objects if o.name.startswith('Sleeve -1') and o.type=='MESH'])
pivot.rotation_mode='QUATERNION'
pivot.rotation_quaternion=gltf_rotation(grasp['arm'])
grip=hinge('Loaf angle',from_gltf(grasp['palm']),bear,[o for o in bread.objects if o.type=='MESH'])
grip.parent=pivot;grip.location-=origin
grip.rotation_mode='QUATERNION'
grip.rotation_quaternion=pivot.rotation_quaternion.inverted()@gltf_rotation(grasp['cradle'])
bpy.context.view_layer.update()
# The loaf should sit between the cupped paw and the chest even before
# any animation is played. Check in the plush's unscaled local coordinates.
collect=grip.matrix_local @ (from_gltf(grasp['anchor'])-from_gltf(grasp['palm']))
anchor_world=pivot.matrix_local @ collect
palm_world=pivot.matrix_local @ (from_gltf(grasp['palm'])-origin)
print('Palm / loaf in body space:',tuple(palm_world),tuple(anchor_world))
assert palm_world.x<anchor_world.x<-.35 and anchor_world.y>palm_world.y

try:
    pref=bpy.context.preferences.addons['cycles'].preferences
    pref.compute_device_type='OPTIX';pref.refresh_devices()
    for device in pref.devices:device.use=device.type=='OPTIX'
    sc.cycles.device='GPU' if any(device.use for device in pref.devices) else 'CPU'
except Exception:sc.cycles.device='CPU'

sc.cycles.samples=12 if draft else 60
def camera(ang,alt,size,w,h):
    cam=sc.camera
    a=math.radians(ang);e=math.radians(alt)
    target=V((-.004,-.024,.173))
    cam.location=target+V((sin(a)*cos(e),-cos(a)*cos(e),sin(e)))*1.35
    cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.ortho_scale=size
    sc.render.resolution_x=w;sc.render.resolution_y=h
def still(file,*values):
    camera(*values)
    sc.render.filepath=str(ROOT/(file+'.png'))
    bpy.ops.render.render(write_still=True)
if draft:
    still('Fit',8,6,.439,780,860)
    still('FitSide',-52,9,.439,650,715)
    still('FitBack',148,9,.439,650,715)
else:
    camera(12,8,.444,1800,1950)
    sc.render.filepath='//Portrait.png'
    bpy.context.view_layer.update()
    bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'Rilakkuma.blend'),compress=True)
    still('Portrait',12,8,.444,1800,1950)
    for label,ang in [('Front',0),('Side',-90),('Back',180)]:
        still(label,ang,5,.436,1220,1400)
