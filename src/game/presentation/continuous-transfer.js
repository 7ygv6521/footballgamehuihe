import {dribble} from '../player-motions.js';

// Snapshots retain player/object identity and Maps, so walk them in place
// rather than JSON serializing them. Only derived motion samplers are removed.
function visit(root, mode){
 const seen=new WeakSet();
 function walk(value,path){
  if(!value||typeof value!=='object'||seen.has(value))return;
  seen.add(value);
  if(value.samplerSpec?.kind==='dribble'){
   if(mode==='pack'){
    if(typeof value.sample!=='function')throw Error('Missing dribble sampler before transfer');
    delete value.sample;
   }else if(mode==='unpack')value.sample=dribble(value.samplerSpec.points,value.samplerSpec.start,
    value.samplerSpec.end,value.samplerSpec.options).sample;
  }
  if(value instanceof Map){for(const [key,item] of value){walk(key,`${path}.mapKey`);walk(item,`${path}.mapValue`);}return;}
  if(value instanceof Set){for(const item of value)walk(item,`${path}.setValue`);return;}
  for(const [key,item] of Object.entries(value)){
   if(typeof item==='function'){
    if(mode==='unpack'&&key==='sample'&&value.samplerSpec?.kind==='dribble')continue;
    throw Error(`Unregistered function in playback snapshot: ${path}.${key}`);
   }
   walk(item,`${path}.${key}`);
  }
 }
 walk(root,'transfer');
 return root;
}

export const packPlaybackTransfer=value=>visit(value,'pack');
export const unpackPlaybackTransfer=value=>visit(value,'unpack');
