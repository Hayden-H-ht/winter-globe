// Browser and worker share the scene. The web build resolves asset imports to
// URLs, whereas the file:// build carries the exact bytes inside its worker.
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';

export let compact=!!globalThis.matchMedia?.('(pointer: coarse)').matches;
export function device(coarse){compact=coarse}

async function fetchAsset(url){
  let response;
  try{response=await fetch(url)}
  catch{throw Error('asset: network')}
  if(!response.ok)throw Error('asset: '+response.status);
  return response;
}
export async function model(file){
  const bytes=typeof file==='string'?await (await fetchAsset(file)).arrayBuffer():file.buffer;
  return new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(bytes,'');
}
export async function bitmap(url,raw=false){
  if(typeof document!=='undefined'){
    const image=new Image();
    image.src=url;
    try{await image.decode()}catch{throw Error('asset: image')}
    return image;
  }
  const blob=await (await fetchAsset(url)).blob();
  return createImageBitmap(blob,raw?{colorSpaceConversion:'none'}:{});
}
