# APP 目录与清单（草案）

> **状态：规划草案。** 当前仓库没有任何代码读取、校验或生成这些文件。字段、目录和流程都可以在下一期调整，不能把它当成已经实现的 API。

用户已确认的保存约定：

- APP 源文件与清单：<code>~/.dsh/app-center/apps/&lt;id&gt;/</code>
- 生成的 .app：<code>~/Applications</code>

本期不创建、不读取这些目录；APP 中心里的数据源是真实空态。

## 未来源目录（模板见 [templates/app](../templates/app/)）

~~~
~/.dsh/app-center/apps/<id>/
├─ app.json          身份与清单（草案）
├─ AGENTS.md        这个 APP 自己的 agent 指令
├─ README.md        给使用者和维护者看的说明
├─ docs/README.md   这个 APP 自己的文档入口
└─ icon.svg          可替换的图标
~~~

- <code>&lt;id&gt;</code> 是稳定标识；建议用小写字母、数字和连字符，例如 <code>my-app</code>。
- 显示名称、描述和版本放在 <code>app.json</code> 中。
- 每个 APP 的 <code>AGENTS.md</code> 应说明它的目标、边界、结构、验证方法以及哪些决定还没有确认。
- APP 不额外注册 DSH 侧栏入口；APP 中心是它的管理入口。

## app.json 草案

~~~json
{
  "schemaVersion": 1,
  "id": "my-app",
  "name": "My App",
  "description": "一句话说明这个 APP 做什么。",
  "version": "0.1.0",
  "icon": "icon.svg"
}
~~~

这些字段目前只是最小草案。入口程序、DSH 能力、权限等字段怎样表达还没有定；没有代码会校验它。

## 启动与依赖（目标行为）

- 独立 APP 依赖 DSH 本体；它可以使用 DSH 的会话、agent、工具、模型、权限等能力。
- 启动时如果 DSH 没有运行，**先尝试自动启动 DSH**；启动失败后才向用户显示清楚的提示。
- 这些行为还没有实现，调用 DSH 能力的协议与身份/权限方式也没有确定。

## 还没有确定的事

- APP 的最终形态：独立 .app、DSH 内独立窗口、独立 Web App，还是别的形式。
- 如何构建、签名、打开和更新 <code>~/Applications</code> 下的 .app。
- 正式 manifest schema、能力调用接口、权限与数据边界。
- 删除和卸载 APP 时如何清理文件。
