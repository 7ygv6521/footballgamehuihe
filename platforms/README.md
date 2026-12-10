# V5.63 跨平台构建与验收

三个入口共用 src/game 下的比赛引擎、阵型指令、计分和动作结算。平台分支基准为 cb6ce3485eda2f4e6221458aef81b590cd46ea31。比赛记录沿用原版本号与格式。

## 运行和构建

使用 Node 22，先在工程根目录运行：

```sh
npm ci
npm install --prefix platforms/wechat
npm run build:game
node scripts/build-platforms.mjs build/platforms
```

- 网页沿用 game-v5-63 入口。独立验收网址使用 platform-v563。
- 微信开发者工具以「小游戏」导入 build/platforms/wechat。游客 AppID 用于打开项目。申请预览码及 iOS、Android 真机测试时，用该游戏已注册的 AppID。素材包含在两个本地分包里。
- Windows 进入 platforms/windows，执行 npm install，然后执行 npx electron-builder --win nsis --x64 --publish never。安装器位于 dist，比赛使用包内资源。本机记录保存在应用 userData 的 matches 目录中。
- SteamPipe 的 Windows depot 内容采用 electron-builder 的 dist/win-unpacked，启动程序为 Football Tactics Coach.exe。运行 node scripts/prepare-steam-depot.mjs AppID DepotID 输出目录，会生成 content 与 app_build.vdf。Steamworks 测试分支上传和安装需该游戏伙伴账号及 AppID、Depot ID。

## 比赛记录

网页继续使用原记录接口。Windows 和微信把比赛写入本机，一场比赛使用一个固定编号。构建时可设置 MATCH_RECORDS_ENDPOINT 为自有 HTTPS /api/matches-v2 地址。微信需要将域名加入 request 合法域名。配置后，设备在联网时以同一写入凭据按序确认完赛记录；没有配置服务的安装包保留本机记录。退出重开后查看比赛历史和从中途继续比赛是两种功能，此版本实现前者。

## 验收

- CI 在新旧源码上运行 451–474 的 24 组开局，逐次比对行动、目标、结果、时间、球、球员位置与球权。首发、换位、换人、设置和暂停恢复另走真实界面或公共指令。
- 浏览器和微信接口宿主测试使用正式渲染器及真正的后台线程。微信接口宿主使用 Chromium Canvas，耗时不可代表微信真机。
- Windows CI 安装 NSIS 安装包，启动离线比赛，归档、重装、重开，再读取既有记录。微信正式体验版需分别在 iOS 和 Android 微信验收切后台、全部分包及整场流畅度；Steam 测试分支需通过 Steam 客户端安装。自动化结果见仓库 Platform acceptance 工作流。
