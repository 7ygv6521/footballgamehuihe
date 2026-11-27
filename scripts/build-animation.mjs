import {build} from 'esbuild';
import fs from 'node:fs';

// Build only the animation lab. No game bundle, framework build or match runner.
const page='animation-atomic-v471';
const source=`public/${page}`;
const deployed=`dist/client/${page}`;

await build({
  entryPoints:['src/animation-atomic/review.js'],
  bundle:true,
  format:'esm',
  target:'es2022',
  outfile:`${source}/review.bundle.js`,
  minifySyntax:true,
  treeShaking:true,
  legalComments:'none',
});

fs.mkdirSync(deployed,{recursive:true});
for(const name of ['index.html','style.css','review.bundle.js','player-head.png']){
  fs.copyFileSync(`${source}/${name}`,`${deployed}/${name}`);
}
const comboPage='animation-combos',comboSource=`public/${comboPage}`,comboDeployed=`dist/client/${comboPage}`;
await build({
  entryPoints:['src/animation-combos/review.js'],bundle:true,format:'esm',target:'es2022',
  outfile:`${comboSource}/review.bundle.js`,minifySyntax:true,treeShaking:true,legalComments:'none',
});
fs.mkdirSync(comboDeployed,{recursive:true});
for(const name of ['index.html','style.css','review.bundle.js'])fs.copyFileSync(`${comboSource}/${name}`,`${comboDeployed}/${name}`);
fs.copyFileSync(`${source}/player-head.png`,`${comboDeployed}/player-head.png`);
// The animation comment board is the only server code this lab changes. Rebuild
// its existing route chunk in place; leave the game and framework output alone.
const chunks='dist/server/_next/static';
if(fs.existsSync(chunks)){
  const routes=fs.readdirSync(chunks).filter(name=>/^route-[\w-]+\.js$/.test(name)&&fs.readFileSync(`${chunks}/${name}`,'utf8').includes('animation_review_comments'));
  if(routes.length!==1)throw new Error(`Expected one animation review route chunk, found ${routes.length}`);
  await build({entryPoints:['app/api/animation-review/route.ts'],bundle:true,platform:'neutral',format:'esm',target:'es2022',external:['cloudflare:workers'],outfile:`${chunks}/${routes[0]}`,minify:true,legalComments:'none'});
}
console.log(`Built ${page} and ${comboPage}; game output untouched.`);
