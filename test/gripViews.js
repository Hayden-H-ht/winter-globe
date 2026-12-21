// Compare candidate grips without rebuilding the user's preview. The local
// origin of GripBind stays fixed at the heel baked into the source mesh.
import * as T from 'three';
import grasp from '../plush/grip.json' with {type:'json'};
import {pose} from '../src/poses.js';
export const variants=[
  [grasp.anchor,grasp.arm],
  [[-0.178,1.011,0.578],[-0.214,-0.537,0]],
  [[-0.168,0.993,0.59],[-0.255,-0.55,0]],
  [[-0.192,0.984,0.606],[-0.226,-0.526,0]],
  [[-0.18,1.008,0.607],[-0.195,-0.521,0]],
  [[-0.164,1.003,0.612],[-0.208,-0.533,0]],
  [[-0.182,0.978,0.598],[-0.244,-0.529,0]],
  [[-0.176,1,0.63],[-0.233,-0.501,0]]
];
export async function review(canvas,w,h,count,post){
  const {rilakkuma}=await import('../src/rilakkuma.js');
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false});
  renderer.setSize(w,h,false);renderer.setClearColor(0x284564);
  const scene=new T.Scene(),cam=new T.OrthographicCamera(-1.29,1.29,1.29,-1.29,.1,30);
  const group=new T.Group();scene.add(group);
  const bear=rilakkuma(group,0,0,0);
  await bear.ready;
  group.children[0].rotation.y=0;group.scale.setScalar(1/.526);
  const paw=group.getObjectByName('PawL'),grip=group.getObjectByName('Grip');
  scene.add(new T.HemisphereLight(0xfafaff,0xb9c4da,1.7));
  const key=new T.DirectionalLight(0xfff2e9,2.0);key.position.set(-5,6,5);scene.add(key);
  const back=new T.DirectionalLight(0x9acaff,1.4);back.position.set(2,5,-1);scene.add(back);
  for(let i=0;i<count;i++){
    const [anchor,arm]=variants[Math.floor(i/4)];
    const slot=i%4,a=[-.12,-.93,.53,-.175][slot];
    const off=slot===3;
    const t=i*6,gesture=off?'Offer':'Idle',age=1.35;
    const actions={clock:t,bear:t-age,gesture,launch:-100,outfit:'baker',lookTime:-100,
      gaze:new T.Vector2(),bells:-100,lamp:-100,charging:false};
    bear.animate(t,actions,new T.Color('white'));
    const state=pose(t,gesture,age);
    const full=new T.Quaternion().fromArray(state.PawL.rotation).multiply(new T.Quaternion().fromArray(state.Grip.rotation));
    const base=new T.Euler(...grasp.arm,'ZYX');
    const r=new T.Euler().setFromQuaternion(paw.quaternion,'ZYX');
    paw.quaternion.setFromEuler(new T.Euler(arm[0]+r.x-base.x,arm[1]+r.y-base.y,arm[2]+r.z-base.z,'ZYX'));
    const center=new T.Vector3(...grasp.palm);
    grip.position.copy(center);
    grip.children[0].position.fromArray(anchor).sub(center).sub(new T.Vector3(...grasp.anchor));
    grip.quaternion.copy(paw.quaternion).invert().multiply(full);
    const target=new T.Vector3(-.305,1.355,.47);
    cam.position.copy(target).add(new T.Vector3(-9*Math.sin(a),1.49,9*Math.cos(a)));cam.lookAt(target);
    renderer.render(scene,cam);
    await post(i,await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.975)));
  }
}
