// Usage: node six/portable.mjs dist/arena-live [output.html]
import fs from 'node:fs';
import path from 'node:path';
const dir=process.argv[2]||'dist/arena-live';
const read=name=>fs.readFileSync(path.join(dir,name),'utf8');
let css=read('font.css').replace(/url\(([^)]+)\)/g,(_,file)=>'url(data:font/woff2;base64,'+fs.readFileSync(path.join(dir,file)).toString('base64')+')');
let js=read('live.js');
js=js.replace('type:"module"','type:"classic"');
let embedded=false;
js=js.replace(/new Worker\(["']\.\/pitch\.js["'],/,()=>{
 embedded=true;
 return 'new Worker(URL.createObjectURL(new Blob(['+JSON.stringify(read('pitch.js'))+'],{type:"text/javascript"})),';
});
console.log('WORKERCODE',js.slice(js.indexOf('new Worker(')-55,js.indexOf('new Worker(')+140));
const debug='<script>window.addEventListener("error",e=>console.error(String(e.message),e.lineno,e.colno));const RealWorker=window.Worker;window.Worker=class extends RealWorker{constructor(url,opt){super(url,opt);this.addEventListener("error",e=>console.error("Worker",String(e.message),e.lineno,e.colno))}}</script>';
if(!embedded)throw Error('Worker entry was not matched');
const doc=read('index.html').replace('<link rel="stylesheet" href="./font.css">',()=>'<style>'+css+'</style>')
 .replace('<script type="module" src="./live.js"></script>',()=>debug+'<script type="module">'+js.replace(/<\/script/gi,'<\\/script')+'</script>')
 .replace(/<a href="\.\.\/arena-seven\/".*?<\/a>/g,'');
if(doc.includes('src="./live.js"'))throw Error('Live bundle was not matched');
fs.writeFileSync(process.argv[3]||'Matchday.html',doc);