# 架构：当前实现与未来目标

## 当前真实实现（已实现）

环境：DSH Desktop 0.3.0-rc.4，macOS。

~~~
DSH Desktop (macOS)
└─ dsh-app-center bundle
   ├─ index.js                      Host 入口：空 apply
   ├─ client.js                     Client 模块（window.__ModuleLoader__）
   │  ├─ sidebar.panellist          id: app-center，order: 20
   │  ├─ main (keyed)               key: app-center
   │  ├─ locale namespace           appCenter：zh / en
   │  └─ localStorage               dsh-app-center.mode.v1
   ├─ locale/*.json                 插件管理使用的 title / description
   └─ icon.svg                      插件图标
~~~

- **没有 Host 服务。** 本期不读写文件、不调用 RPC、不注册工具，也不发网络请求。
- **不加工 DSH 本体。** 插件只通过 DSH 的 <code>sidebar.panellist</code> 和 <code>main</code> 槽位贡献界面；点击侧栏后由 DSH 自带的布局把主面板切到 key 为 <code>app-center</code> 的条目。
- **平台限制有两层。** manifest 的 <code>dsh.bundle.platforms</code> 限定 Node Host 为 <code>darwin</code>；客户端 apply 还会检查 <code>document.documentElement.dataset.platform === "darwin"</code>，普通 Web 页面就算加载了模块也不会注册入口。
- **模式状态只在客户端。** 使用 localStorage 的 <code>dsh-app-center.mode.v1</code>；读取时只接受 <code>ordinary</code> 或 <code>professional</code>，其他值按「未选择」处理。它属于当前 Desktop 客户端 origin，不写进 DSH profile，不同步到其他设备。
- **「我的 APP」是常量空态。** 没有读取目录或数据源，没有示例数据；「新建 APP」打开的是静态占位弹层。
- **样式只用 DSH 主题 token。** <code>--dsw-alias-*</code>、<code>--dsw-radius-*</code>、<code>--dsw-elevation-*</code> 等变量由 DSH 主题提供，自动适配浅/深色；全部 class 带 <code>dsh-app-center-</code> 前缀，样式随页面组件卸载。
- **不导入 DSH 客户端 UI 组件。** 按钮、单选卡片、模态按最小语义自行实现：原生 radio、<code>&lt;dialog&gt;</code> 的 showModal、Escape 与焦点归还、<code>aria-*</code>、focus-visible 描边。

## 未来目标（规划 / 草案，尚未实现）

~~~
APP 中心（DSH Desktop 内）
   ├─ 读取/校验 ~/.dsh/app-center/apps/<id>/app.json
   ├─ 管理 APP 生命周期
   └─ 打开 APP
          ↓
   独立图标的 macOS APP（形态未定）
          ├─ 依赖 DSH；DSH 未运行时尝试自动启动，失败则提示
          ├─ 通过 DSH 的能力接口使用会话、agent、工具、模型、权限等
          └─ 生成物按约定放在 ~/Applications
~~~

已确认但尚未实现的方向：

- APP 源文件与清单放 <code>~/.dsh/app-center/apps/&lt;id&gt;/</code>，生成的 .app 放 <code>~/Applications</code>。
- APP 不注册 DSH 侧栏入口；APP 中心是管理入口。
- APP 启动时如 DSH 没运行，先尝试自动启动 DSH，失败后给用户明确提示。
- 普通 / 专业模式的提示词只为新建 APP 使用，不影响其他会话。

这些都是目标，不是 API 契约。以下问题还没有答案：独立 APP 的确切形态、调用 DSH 能力的接口与身份/权限模型、构建和签名方式、更新与卸载策略、正式 manifest schema。不要在实现中把它们当作已定事实。参见 [app-format.md](app-format.md) 和 [roadmap.md](roadmap.md)。

## 设计原则

- **KISS：** 首期没有 Host 代码、构建器、依赖库或通用框架。
- **复用 DSH，不复制 DSH：** 模型、会话、agent、工具与权限应由 DSH 本体提供；APP 中心不维护第二套 agent 循环。
- **用户可见状态必须真实：** 空态就是空态；占位就明确说明尚未实现。
- **先落到真实 DSH 槽位中验证：** 通过 DSH Desktop 窗口验证，不改 DSH 本体，也不把独立的 mock HTML 当作成品。
