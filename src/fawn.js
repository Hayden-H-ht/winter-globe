import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import file from './Snowdrop.glb';
import {addFleece,combed} from './fleece.js';

// The fawn's procedural coat is the largest synchronous part of scene setup.
// Keep a lighter strand count on phones and small-memory devices, where the
// opening should remain responsive. The close-up still uses the same mesh and
// materials, only with fewer generated fibres.
const fleeceQuality=typeof navigator==='undefined'?1:
  (matchMedia('(pointer:coarse)').matches||((navigator.deviceMemory||8)<=4)? .22:1);

function yarn(source,part,painted){
  if(part.startsWith('EyeLight'))return new T.MeshBasicMaterial({color:0xfff8e8});
  const enamel=part.startsWith('Iris')||source.name==='Nose';
  const soft=/Coat|Brushed|wool/.test(source.name);
  const color=source.color.clone().multiply(new T.Color(1.19,.91,.77));
  const mat=new T.MeshPhongMaterial({
    color,vertexColors:painted,side:T.DoubleSide,
    shininess:enamel?42:8,specular:enamel?0x643f39:0x140d0b
  });
  if(!soft)return mat;
  const face=part.startsWith('Head');
  const body=part==='Body';
  mat.customProgramCacheKey=()=>face?'sleepy-face':body?'folded-legs':'snow-wool';
  mat.onBeforeCompile=s=>{
    s.vertexShader='varying vec3 plushPos;\n'+s.vertexShader.replace(
      '#include <begin_vertex>','#include <begin_vertex>\nplushPos=position;');
    s.fragmentShader='varying vec3 plushPos;\n'+s.fragmentShader;
    combed(s);
    // Local contact from the cap and neck follows the figure, including
    // when the head lifts above the otherwise stationary shadow map.
    s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',
      'outgoingLight+=vec3(.156,.109,.071)*diffuseColor.rgb;\n'+
      (face?'outgoingLight*=1.-.34*smoothstep(.075,.222,plushPos.y);\n':
       body?'outgoingLight*=(.64+.36*smoothstep(.0,.23,plushPos.y))*(1.-.46*smoothstep(.34,.75,plushPos.y)*smoothstep(-.12,.28,plushPos.x));\n':'')+
      '#include <opaque_fragment>');
  };
  return mat;
}

export function fawnModel(parent){
  const root=new T.Group();
  parent.add(root);
  const parts=[],fibres=[],eyes=[],glints=[],lids=[];
  const rest=new T.Quaternion(),look=new T.Quaternion(),hinge=new T.Vector3();
  const z=new T.Vector3(0,0,1),y=new T.Vector3(0,1,0);
  let head,body;
  const ready=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(file.buffer,'').then(({scene})=>{
    scene.scale.set(.446,.446,-.446);
    scene.position.y=-.028;
    root.add(scene);
    head=scene.getObjectByName('Head');
    body=scene.getObjectByName('Body');
    hinge.copy(head.position);
    rest.copy(head.quaternion);
    scene.traverse(ob=>{if(ob.isMesh)parts.push(ob)});
    const fabrics=new Map();
    for(const ob of parts){
      const part=ob.userData.name||ob.name;
      const source=ob.material;
      const key=source.name+(part.startsWith('Head')?' face':part==='Body'?' body':'');
      if(!fabrics.has(key))fabrics.set(key,yarn(source,part,!!ob.geometry.attributes.color));
      ob.material=fabrics.get(key);
      if(/^(Iris|EyeLight)/.test(part)){
        ob.scale.setScalar(1);
        (part.startsWith('Iris')?eyes:glints).push(ob);
      }
      if(/^(Lid|Lash)/.test(part))lids.push(ob);
      ob.castShadow=part==='Body'||part==='Tail';
      if(/Coat|Brushed|Hand-knit/.test(source.name))addFleece(ob,'fawn',part,fibres,fleeceQuality);
      if(/^(Bobble|Tassel)/.test(part))addFleece(ob,'pom',part,fibres);
    }
    animate(0);
  });
  function animate(time,age=100,detail=false){
    if(!head)return;
    const ease=(a,b)=>T.MathUtils.smoothstep(age,a,b);
    const lift=ease(.04,.99)*(1-ease(2.32,3.43));
    const blink=ease(1.41,1.52)*(1-ease(1.52,1.68));
    const open=ease(.16,.65)*(1-ease(2.18,2.78))*(1-blink);
    const breath=Math.sin(time*1.66)*.005;
    body.scale.y=1+breath;
    head.position.copy(hinge);
    head.position.y+=.086*lift+breath;
    head.quaternion.copy(rest).multiply(look.setFromAxisAngle(z,.249*lift+breath))
      .multiply(look.setFromAxisAngle(y,.116*lift));
    for(const ob of lids)ob.visible=open<=.09;
    for(const ob of eyes){
      ob.visible=open>.09;
      ob.morphTargetInfluences[0]=open;
    }
    for(const ob of glints)ob.visible=open>.82;
    for(const g of fibres)g.setDrawRange(0,Math.floor(g.index.count*(detail?1:.12)/9)*9);
  }
  return {root,ready,parts,animate};
}
