import fs from 'node:fs';
import path from 'node:path';
const [appId, depotId, target] = process.argv.slice(2);
if (!/^\d+$/.test(appId || '') || !/^\d+$/.test(depotId || '') || !target)
  throw Error('用法：node scripts/prepare-steam-depot.mjs AppID DepotID 输出目录');
const dest = path.resolve(target),
  source = path.resolve('platforms/windows/dist/win-unpacked');
if (!fs.existsSync(path.join(source, 'Football Tactics Coach.exe')))
  throw Error('先构建 Windows 安装包');
fs.mkdirSync(dest, { recursive: true });
fs.cpSync(source, path.join(dest, 'content'), { recursive: true });
fs.writeFileSync(
  path.join(dest, 'app_build.vdf'),
  `"AppBuild"
{
 "AppID" "${appId}"
 "Desc" "V5.63 Windows"
 "BuildOutput" "output"
 "ContentRoot" "content"
 "Depots"
 {
  "${depotId}"
  {
   "FileMapping"
   {
    "LocalPath" "*"
    "DepotPath" "."
    "recursive" "1"
   }
  }
 }
}
`,
);
