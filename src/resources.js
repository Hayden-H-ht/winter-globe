// Browser and worker share the scene. The web build resolves asset imports to
// URLs, whereas the file:// build carries the exact bytes inside its worker.
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';

export let compact=!!globalThis.matchMedia?.('(pointer: coarse)').matches;
let files={};
export function device(coarse,assets){compact=coarse;files=assets}
function take(url){
  const file=files[url];
  if(file)delete files[url];
  return file;
}

async function fetchAsset(url){
  let response;
  try{response=await fetch(url)}
  catch{throw Error('asset: network')}
  if(!response.ok)throw Error('asset: '+response.status);
  return response;
}
export async function model(file){
  const bytes=typeof file==='string'?(take(file)||await (await fetchAsset(file)).arrayBuffer()):file.buffer;
  return new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(bytes,'');
}
export async function bitmap(url,raw=false){
  const source=take(url)||url;
  const type=url.includes('.webp')?'image/webp':url.includes('.png')?'image/png':'image/jpeg';
  const blob=source.avif||(source instanceof ArrayBuffer?new Blob([source],{type}):null);
  if(typeof document!=='undefined'){
    const image=new Image();
    image.src=blob?URL.createObjectURL(blob):source;
    try{await image.decode()}catch{
      if(source.fallback)return bitmap(source.fallback,raw);
      throw Error('asset: image');
    }
    finally{if(blob)URL.revokeObjectURL(image.src)}
    return image;
  }
  const input=blob||await (await fetchAsset(source)).blob();
  try{return await createImageBitmap(input,raw?{colorSpaceConversion:'none'}:{})}
  catch{
    // An embedded browser can support AVIF in <img> but not in its worker.
    // take() already consumed the alternative. Retry with the canonical URL.
    if(source.fallback)return bitmap(source.fallback,raw);
    throw Error('asset: image');
  }
}
