import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import file from '../Rilakkuma-Winter.glb';
import {add,group,star,light,V} from './kit.js';
import {pose} from './poses.js';
import grasp from '../plush/grip.json' with {type:'json'};

// Combine stationary zipper teeth, embroidery and cloth patches per joint.
// Keep Blender surfaces while batching each joint into a few draw calls.
import {fleeceType,combed,addFleece} from './fleece.js';
function prepare(root,loafHits,plushHits,fibres){
  const bins=new Map(),fabric=new Map();
  root.traverse(m=>{
    if(!m.isMesh)return;
    const key=m.parent.uuid+':'+m.material.uuid;
    if(!bins.has(key))bins.set(key,[]);
    bins.get(key).push(m);
  });
  for(const parts of bins.values()){
    const first=parts[0],source=first.material,parent=first.parent;
    const part=first.userData.name||first.name;
    const nap=fleeceType(source.name,part);
    if(!fabric.has(source)){
      const name=source.name;
      const metal=/Chain|pull/.test(name);
      const bakery=name.startsWith('Bakery / ');
      const base=source.color.clone();
      if(name.includes('Honey brown'))base.set(0xd7823b);
      if(name.includes('Custard'))base.set(0xffd863);
      if(!bakery&&/Espresso|Cocoa/.test(name))base.set(0x321a1b);
      const mat=new T.MeshPhongMaterial({color:base,map:source.map,shininess:metal?36:9,specular:metal?0xffeac2:0x201518});
      if(bakery){
        mat.side=T.DoubleSide;
        if(source.map){
          source.map.anisotropy=4;
          mat.color.setRGB(1.20,1.01,.86);
        }else{
          mat.emissive.copy(base).multiplyScalar(.16);
          mat.color.multiply(new T.Color(1.17,1.04,.93));
          if(/Vanilla velour|Folded edge/.test(name))mat.color.multiply(new T.Color(.85,.758,.68));
          if(name.includes('Toasted crust'))mat.color.multiplyScalar(1.33);
        }
      }
      if(/Honey brown|Milk|Custard/.test(name)||bakery){
        if(!bakery)mat.emissive.copy(base).multiplyScalar(.125);
        const checkered=name.includes('Windowpane');
        if(checkered)mat.defines={CHECKS:1};
        mat.customProgramCacheKey=()=>nap?'undercoat':'cloth';
        mat.onBeforeCompile=shader=>{
          shader.vertexShader='varying vec3 plushPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nplushPos=position;');
          shader.fragmentShader='varying vec3 plushPos;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
            vec3 fibre=fract(floor(plushPos*123.)*vec3(.108,.112,.0973));
            fibre+=dot(fibre,fibre.yzx+31.32);
            diffuseColor.rgb*=.89+.22*fract((fibre.x+fibre.y)*fibre.z);
            #ifdef CHECKS
              diffuseColor.rgb*=1.-.31*smoothstep(1.17,1.44,plushPos.y);
              diffuseColor.rgb*=.80+.20*smoothstep(.79,.94,plushPos.y);
            #endif`);
          if(nap)combed(shader);
        };
      }
      fabric.set(source,mat);
    }
    let mat=fabric.get(source);
    const head=parts.some(part=>part.userData.name==='01 / Head');
    const bread=(first.userData.name||first.name).startsWith('Baguette');
    if(bread){
      const surface=mat;
      mat=surface.clone();
      mat.customProgramCacheKey=()=> 'toasted-loaf-in-palm';
      mat.onBeforeCompile=shader=>{
        surface.onBeforeCompile(shader);
        // Grip rotates around the actual palm, so the contact shadow stays
        // in loaf space even when the bear extends and turns its wrist.
        shader.uniforms.palmCenter={value:new T.Vector3(...grasp.palm)};
        shader.fragmentShader='uniform vec3 palmCenter;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
          float contact=1.-smoothstep(.16,.30,distance(plushPos,palmCenter));
          outgoingLight*=1.-contact*vec3(.33,.41,.45);
          #include <opaque_fragment>`);
      };
    }
    if(head){
      // Local occlusion from the brim follows the head during every gesture.
      const shell=mat;
      mat=shell.clone();
      mat.customProgramCacheKey=()=> 'plush-with-cap';
      mat.onBeforeCompile=shader=>{
        shell.onBeforeCompile(shader);
        shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
          float brim=smoothstep(.23,.622,plushPos.y+.094*plushPos.z)
             *(1.-smoothstep(.55,.82,abs(plushPos.x)))*smoothstep(.16,.59,plushPos.z);
          outgoingLight*=1.-brim*vec3(.37,.44,.51);
          #include <opaque_fragment>`);
      };
    }
    const g=parts.length===1?first.geometry:mergeGeometries(parts.map(p=>p.geometry));
    for(const part of parts)parent.remove(part);
    const ob=add(parent,g,mat);
    if(!bread)plushHits.push(ob);
    if(nap)addFleece(ob,nap,part,fibres,matchMedia('(pointer:coarse)').matches?.22:1);
    if(bread)loafHits.push(ob);
  }
}

export function rilakkuma(parent,x,y,z){
  const base=group(parent,x,y,z);
  base.rotation.y=.44;
  const joints={},target=new T.Quaternion(),scale=V();
  const fibres=[];let quality=-1;
  const loafHits=[],plushHits=[];
  const ready=new GLTFLoader().parseAsync(file.buffer,'').then(({scene})=>{
    prepare(scene,loafHits,plushHits,fibres);
    base.add(scene);
    scene.scale.setScalar(5.26);
    for(const key of Object.keys(pose(0,'Idle',0))){
      joints[key]=scene.getObjectByName(key);
      if(!joints[key])throw Error('Missing joint '+key);
    }
  });
  const wish=group(base,0,.48,.54);
  star(wish,0,0,0,.154);
  const halo=light(wish,0,.02,.08,.78,0xffc071,.97);
  const sparks=Array.from({length:11},(_,i)=>{
    const s=group(base);star(s,0,0,0,.028+.011*(i%3));light(s,0,0,.015,.21,0xffcd71,.8);return s;
  });
  const smooth=T.MathUtils.smoothstep;
  let prior=-1;
  function animate(t,actions,tint){
    const detail=actions.portrait??1;
    const level=.24+.76*smooth(detail,.14,.88);
    if(level!==quality){
      for(const g of fibres)g.setDrawRange(0,Math.floor(g.userData.follicles*level)*9);
      quality=level;
    }
    const now=actions.clock,age=now-actions.bear,flight=now-actions.launch;
    const dt=now-prior;prior=now;
    const ease=dt<=0||dt>.32?1:1-Math.exp(-dt*19);
    const focus=1-smooth(now-actions.lookTime,1.3,2.5);
    const bell=now-actions.bells,lamp=now-actions.lamp;
    const following=flight<2.5&&actions.launch>actions.bear;
    const gesture=actions.charging||following?'Wish':actions.gesture;
    const at=actions.charging ? now-actions.hold : following ? .9+flight : age;
    const look=gesture==='Wish'?0:focus;
    const nod=(1-smooth(bell,0,1.85))*Math.sin(10*bell);
    const peek=smooth(lamp,0,.41)*(1-smooth(lamp,.78,1.65));
    const targets=pose(t,gesture,at,actions.gaze.x*look,actions.gaze.y*look,nod,peek,true);
    for(const [key,part] of Object.entries(targets)){
      const ob=joints[key];
      if(part.scale)ob.scale.lerp(scale.fromArray(part.scale),ease);
      else ob.quaternion.slerp(target.fromArray(part.rotation),ease);
    }
    actions.present=wish;
    const charge=actions.charging?smooth(now-actions.hold,.1,.9):0;
    const shimmer=gesture==='Stretch'?smooth(age,.38,.95)*(1-smooth(age,1.31,2.47)):0;
    wish.position.y=.47+.14*(flight<.18?1:charge);
    wish.rotation.z=.22+.53*charge;
    wish.scale.setScalar(charge);
    wish.visible=charge>0;
    halo.material.color.set(0xffc071).lerp(tint,.38);
    for(let i=0;i<sparks.length;i++){
      const node=sparks[i];node.visible=charge>0||shimmer>0;
      if(!node.visible)continue;
      const a=i*2.4+now*2.5;
      if(charge>0){
        const r=.63-.38*charge;
        node.position.set(r*Math.cos(a),.58+.55*(1-charge)+.52*r*Math.sin(a),.49+.15*Math.sin(a));
      }else{
        node.position.set(.84*Math.cos(a),1.29+.61*Math.sin(a)+.12*age,.14);
      }
      node.scale.setScalar(charge||shimmer);node.rotation.z=a;
    }
  }
  return {animate,ready,loafHits,plushHits};
}
