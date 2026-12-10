import {gzipSync,gunzipSync,strToU8,strFromU8} from 'fflate';
export function createWXArchive(wx){
 const fs=wx.getFileSystemManager(),dir=wx.env.USER_DATA_PATH+'/matches';
 try{fs.accessSync(dir);}catch{fs.mkdirSync(dir,true);}
 const file=id=>{if(typeof id!=='string'||!/^[a-zA-Z0-9-]{1,100}$/.test(id))throw Error('无效比赛编号');return dir+'/'+id+'.gz';};
 function read(id){return JSON.parse(strFromU8(gunzipSync(new Uint8Array(fs.readFileSync(file(id))))));}
 function replace(path,bytes){const tmp=path+'.tmp';fs.writeFileSync(tmp,bytes);fs.renameSync(tmp,path);}
 return {read,save(text){const r=JSON.parse(text),p=file(r.projectRecordId),z=gzipSync(strToU8(text),{level:1});replace(p,z.buffer);replace(p+'.meta',JSON.stringify({id:r.projectRecordId,score:r.match.score,game_version:r.gameVersion,at:Date.now()}));},
 list(){return fs.readdirSync(dir).filter(f=>f.endsWith('.gz')).map(f=>{const id=f.slice(0,-3);try{return JSON.parse(fs.readFileSync(file(id)+'.meta','utf8'));}catch{const r=read(id);return {id,score:r.match.score,game_version:r.gameVersion,at:0};}}).sort((a,b)=>b.at-a.at);}};
}