# 贡献指南

## 开发环境

编者的环境如下：

- 开发工具  
Visual Studio Code、Github Desktop、Git

- AI 辅助（按常用排序，纯聊天及古法 CV，无助理）  
深度求索 DeepSeek、Google Gemini（网页）、阿里 通义千问、OpenAI ChatGPT、Microsoft Copilot

- AI Agent（辅助分析）  
DeepSeek Harness

- 浏览器（按常用排序，除第一位外不常访问）  
Microsoft Edge > Supermium > 百分浏览器

- 浏览器插件（有冲突时会适配）  
脚本管理器、uBlock Origin、ZeroOmega、Dark Reader、Header Editor

- 脚本管理器（按常用排序，除第一位外不常访问）  
篡改猴 > 脚本猫 > 暴力猴 > Via

- 使用的网盘  
脚本中有提到的均有在使用，但不常用

## 开发指南

克隆本项目的 `dev` 分支，使用 Node.js 24。只修改 `src/` 下的主脚本源码，根目录的 `（改）网盘直链下载助手.user.js` 会由构建命令重新生成。另一个「百度网盘会员青春版」脚本独立维护，不参与拼装。

| 路径 | 内容 |
| --- | --- |
| [src/main.js](../src/main.js) | 油猴脚本闭包、各文件的拼装顺序、启动入口 |
| [src/metadata.js](../src/metadata.js)、[src/config.js](../src/config.js) | 油猴脚本头、网盘接口及页面配置 |
| [src/core/](../src/core/) | 状态、通用工具、网络请求、设置和站点选择 |
| [src/providers/](../src/providers/) | 各家网盘的页面适配及直链获取 |
| [src/download/](../src/download/) | 分片下载、任务、命令转换和下载界面 |
| [src/download/clients/](../src/download/clients/) | IDM、Aria2 / MDM、比特彗星和 AB Download Manager 推送 |
| [src/ui/](../src/ui/) | 设置窗口、主题、样式、事件和更新日志 |

### 新增源码文件

[构建脚本](../scripts/build.mjs) 只展开 `src/main.js` 中的两种指令。路径相对于 `src/`，每个源码文件应引用一次。

- `// @include providers/aliyun.js` 在指令所在位置插入整个文件，适合声明变量和网盘适配器。
- `// @members download/clients/aria2.mjs` 将对象成员插入当前对象。文件首尾各用一行 `export default {` 和 `};` 包裹，保留成员后的逗号。

拼装时会保留原有缩进和模板字符串。所有模块共用同一个油猴脚本闭包，无需在浏览器中加载额外模块。构建不会自动修改版本号。

### 本地验证与发布

- `npm run build` 校验文件引用和脚本语法，生成根目录的主脚本。
- `npm test` 重新构建并运行测试，包括对最终脚本的下载器测试。构建和测试只依赖 Node.js 内置模块。
- 提交拉取请求时可以只提交源码。若本地已构建，请避免把根目录的产物改动一起暂存。

[GitHub Actions](workflows/build-userscript.yml) 会在拉取请求、手动运行和推送到 `dev` 或 `main` 时构建并测试。从运行页面的 Artifacts 下载 `LinkSwift`，解压后可安装其中的 `.user.js`。

只有推送到上述两个分支时才会回写。工作流使用内置的 `GITHUB_TOKEN`，需要仓库允许 `contents: write` 且分支规则允许机器人提交。若产物未变或分支已前进，则跳过提交。回写完成后，继续开发前先同步远端分支。

### 提交说明

为 base 编写的函数记得署上自己的帐号名/昵称，并加上 description……

不需要修改脚本版本，只需要做好自己想做的功能即可……

欢迎 AI 辅助实现的拉取请求。  
对于改动过大、不适合项目或暂不符合预期的拉取请求，我可能仅作参考而不直接合并，也有可能会因为懒于实现而长期搁置……  
我还可能直接在原拉取请求上追加修改提交。  
若后续由我自行实现或做了较大改写无法分离，会在提交中通过 `Co-authored-by: Name <email>` 注明你的贡献。

余下待编。总之编好后提交拉取请求 **到 dev 分支** 即可。

---

silence is golden.