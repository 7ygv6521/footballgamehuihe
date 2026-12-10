import portraitSamples from '../data/portrait-samples.json' with {type:'json'};

const sources=['head-angle-samples.webp','head-team-0.webp','head-team-1.webp'];
export const GAME_PORTRAIT_FIT=Object.freeze({seatR:.5,sideR:.25});
let images=null;
let ready=false;

export async function loadGamePortraits(loadImage){
 if(!loadImage&&typeof Image==='undefined')return false;
 if(loadImage){try{images=Object.fromEntries(await Promise.all(sources.map(async name=>[name,await loadImage(name)])));ready=true;return true;}catch{ready=false;return false;}}
 if(!images)images=Object.fromEntries(sources.map(name=>{
  const image=new Image();
  image.src=new URL(`/game-v5-28-preferences/assets/${name}`,document.baseURI).href;
  return [name,image];
 }));
 try{
  await Promise.all(Object.values(images).map(image=>image.decode()));
  ready=true;
  return true;
 }catch(error){
  console.warn('New player portraits could not load; using the previous atlas.',error);
  return false;
 }
}

export function getGamePortrait(side,num){
 const sample=portraitSamples.teams[side]?.[num-1];
 if(!ready||!sample)return null;
 return {...sample,image:images[sample.source],normalized:true};
}
