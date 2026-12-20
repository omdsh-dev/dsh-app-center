# APP 中心 · dsh-app-center

为 DSH Desktop 打造的 APP 中心插件：在左侧栏提供一个入口，用来发现、创建和管理依附 DSH、拥有独立图标的 macOS APP。

当前是首期「可安装的界面骨架」。界面流程、文档和规范先落地；真正的 APP 创建、扫描、安装和运行尚未实现。

## 当前可用

- 左侧栏「APP 中心」入口与独立主面板。
- 首次进入时选择「普通用户 / 专业用户」；整个 desktop profile 记住一次，之后可在页头切换。
- 「我的 APP」真实空态和「新建 APP」入口。
- 点击「新建 APP」打开占位弹层，说明创建流程将在下一期接入。
- 跟随 DSH 语言的简体中文 / English 界面。

## 尚未实现

- 发现或读取真实 APP、创建 APP、生成独立 .app、启动 APP。
- 把用户模式接入新建 APP 的提示词或任何 agent 流程。
- Windows、Linux、普通 Web 客户端。

## 安装

要求：macOS、DSH Desktop 0.3.x（兼容范围 <code>^0.3.0-rc.4</code>）。

通过 DSH 的插件管理（Plugins → 添加插件 → 本地目录）选择本仓库根目录安装，或在可用的环境里用 <code>plugin_manager</code> 的 <code>install_bundle</code> 安装。安装后启用 <code>app-center</code> 行即可在左侧栏看到入口。

## 使用

1. 打开左侧栏的「APP 中心」。
2. 第一次进入时，选择：

   - **普通用户** — 不想关心技术细节，以后新建 APP 时由 DSH 直接替用户决策。
   - **专业用户** — 我需要关心技术细节，先讲清方案与技术细节再确认。

3. 选择后进入「我的 APP」空态，点击「新建 APP」查看占位说明。
4. 页头右上角的模式控件可以随时切换。

模式只影响以后新建 APP 时 DSH 的决策方式，不影响其他 DSH 会话。当前它保存在 Desktop 客户端的 <code>localStorage</code> 键 <code>dsh-app-center.mode.v1</code>（值为 <code>ordinary</code> / <code>professional</code>），不写 Host 配置、不跨设备同步。想重新看到首次选择，可在桌面客户端该页面的开发者工具里删除这个键后刷新页面。

## 仓库结构

| 路径 | 作用 |
|---|---|
| <code>package.json</code>、<code>cordis.patch.yml</code> | DSH bundle 清单与插件行 |
| <code>index.js</code> | Host 入口（首期为空） |
| <code>client.js</code> | DSH Client 入口：槽位注册与全部界面逻辑 |
| <code>icon.svg</code>、<code>locale/</code> | 插件图标和插件管理元数据 |
| <code>docs/</code> | 首期产品定义、架构、APP 规范草案与路线图 |
| <code>prompts/</code> | 普通 / 专业模式的提示词草案 |
| <code>templates/app/</code> | 新 APP 的可复制骨架 |
| <code>scripts/check.mjs</code> | 无依赖的静态校验脚本 |

## 开发

不需要安装依赖或构建，直接运行：

~~~sh
npm run check
node --check client.js
node --check index.js
~~~

修改界面或行为后，要更新相应文档，并在 DSH Desktop 里实际验证首次选择、模式记忆与切换、空态和占位弹层。

## 文档

- [docs/README.md](docs/README.md) — 文档索引
- [docs/product.md](docs/product.md) — 产品定义、模式与首期范围
- [docs/architecture.md](docs/architecture.md) — 当前实现与未来目标架构
- [docs/app-format.md](docs/app-format.md) — APP 目录与清单草案
- [docs/roadmap.md](docs/roadmap.md) — 路线图与未决问题
- [AGENTS.md](AGENTS.md) — 在本仓库工作的 agent 指令

## 许可

MIT，见 [LICENSE](LICENSE)。
