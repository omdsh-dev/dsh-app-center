# AGENTS.md — dsh-app-center

这是在这个仓库里工作的 agent 的项目指令。先读完本文件，再读 [docs/README.md](docs/README.md)。

## 项目是什么

**APP 中心**是一个 DSH Desktop 插件，负责发现、创建和管理「依附 DSH 本体、能调用 DSH 能力、拥有独立图标」的 macOS APP。APP 中心本身注册在 DSH 的左侧栏；每个 APP 不再额外占一个 DSH 侧栏入口。

当前处于**首期界面骨架**。已交付：可安装的插件外壳、首次模式选择与切换、APP 列表空态、新建 APP 占位弹层、文档、提示词和 APP 模板。不要把它当成可用的 APP 创建器。

## 先读什么

- 产品定义与已确认决定：<code>docs/product.md</code>
- 当前实现与目标边界：<code>docs/architecture.md</code>
- 未来 APP 的目录与草案：<code>docs/app-format.md</code>
- 首期范围、下一步和未决问题：<code>docs/roadmap.md</code>
- 模式提示词：<code>prompts/ordinary-user.md</code>、<code>prompts/professional-user.md</code>

文档用简体中文写；界面文案同时提供简体中文和 English，统一通过客户端 locale 字典读取。

## 必须保留的约定

- **仅 macOS、仅 DSH Desktop。** bundle 清单里的 <code>dsh.bundle.platforms</code> 是 <code>["darwin"]</code>，客户端在 <code>data-platform="darwin"</code> 之外不注册入口。不要顺手扩到 Windows、Linux 或普通 Web。
- **APP 的定义**：依附 DSH、能调用 DSH 能力、独立图标的 macOS 应用，可以依赖 DSH 必须先启动。**它的具体实现形态还没有定**，不要把 .app、窗口、Web App 或某个运行时写成既成事实。
- **管理模式**：APP 由 APP 中心发现、创建和管理；每个 APP 不占 DSH 侧栏。不要给 APP 增加自有的 DSH 侧栏注册。
- **模式只影响新建 APP 的提示词**，不影响其他会话。普通用户由 DSH 直接替用户决策；专业用户先讲清方案、技术细节与取舍再确认。
- **模式按 desktop profile 记住一次，可在 APP 中心页头切换。** 当前实现用客户端 localStorage 键 <code>dsh-app-center.mode.v1</code>，值为 <code>ordinary</code> / <code>professional</code>。不要未经要求改成 Host 配置或全局系统提示词。
- **首期不接触真实 APP 数据**：列表是真实空态，不读 <code>~/.dsh/app-center/apps</code>，不写 <code>~/Applications</code>。这两个路径只是未来约定，写在 <code>docs/app-format.md</code> 里。
- **未决问题不要自行拍板**：DSH 特色清单、独立 APP 的最终形态、正式 manifest schema、能力调用接口、签名与权限都还没有确认。不要悄悄引入依赖或扩大范围。

## 代码地图与 DSH 约束

- <code>package.json</code> 是 DSH bundle 清单；<code>cordis.patch.yml</code> 插入 id 为 <code>app-center</code>、name 为 <code>dsh-app-center</code> 的插件行；<code>index.js</code> 是空 Host 入口。
- <code>client.js</code> 是手写的 <code>window.__ModuleLoader__.load</code> 模块，id 必须等于包名 <code>dsh-app-center</code>。首期故意没有构建步骤和第三方依赖；不要为了顺手重构引入打包器。
- 客户端只注册两个地方：<code>sidebar.panellist</code>（id <code>app-center</code>、order 20）和 keyed 的 <code>main</code>（key <code>app-center</code>）。二者 id 必须一致，由 DSH 自带布局完成切换。
- 客户端 apply 要先确认 <code>document.documentElement.dataset.platform === "darwin"</code>。不要绕过这个判断。
- 界面只能使用 DSH 的主题 token（<code>--dsw-alias-*</code>），不要写死颜色；所有 class 加 <code>dsh-app-center-</code> 前缀，样式用组件内 <code>&lt;style&gt;</code> 随组件卸载清理。不要改 DSH 本体或给 <code>document.body</code> 追加东西。
- 不要 <code>require</code> 或 import DSH 的 Client UI primitives / 其他 Harness Client 包来做界面；需要按钮、弹层等就自己写最小语义实现（当前就是如此）。不要读别的插件的 DOM/CSS。
- 所有可见文字都走 <code>ctx.locale.register(NS, { zh, en })</code>，两种语言同步修改。插件管理元数据在 <code>locale/en.json</code> 与 <code>locale/zh.json</code>。
- 不要直接写用户 profile 的 <code>package.json</code> / <code>cordis.patch.yml</code>；需要安装或重载时用 <code>plugin_manager</code> 的 bundle 操作。
- 不要为「以后可能用得上」加 Host 服务、工具、Agent 集成、状态管理库或通用组件库。保持 KISS。

## 修改之后

1. 运行 <code>npm run check</code>（内含 <code>node --check</code>）。
2. 若改了界面，在 DSH Desktop 里实际验证：左侧栏入口 → 首次选择 → 列表空态 → 新建占位弹层 → 模式切换与重新打开后的记忆。
3. 验证结束后清掉测试写入的 <code>dsh-app-center.mode.v1</code>，让下一位用户看到首次选择。
4. 行为或边界有变化时，同步更新 <code>docs/</code>、<code>README.md</code> 和相关提示词/模板。
5. 若需要新的产品决定，先问用户；不要自己补一个「合理」答案。

## 当前验证限制

- 模式持久化用的是当前 Desktop 客户端 origin 的 localStorage，不是 Host profile 配置，不跨设备同步。改这一点需要用户明确同意。
- 本期没有自动化的 DOM/组件测试；真实界面验证用 DSH Desktop 窗口进行。<code>scripts/check.mjs</code> 只检查清单、文件、字典一致性等静态约束。
