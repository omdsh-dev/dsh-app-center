# APP 产品与交互文档

## 产品

- 目标用户：在 macOS 上使用 DSH 桌面 APP 的用户
- 核心场景：通过独立桌面窗口 / 悬浮窗 / 菜单栏快速调用 DSH 能力

## 交互

- 主窗口：`ui/index.html`
- 悬浮窗：`ui/floating.html`
- 菜单栏与通知：通过 `window.DSHApp.tray` 与 `window.DSHApp.notify` 提供

## 数据与权限

- 能力权限统一声明在 `app.json` 的 `capabilities` 字段，用户可随时在 DSH APP 中心开关。
- 高风险能力（如桌面自动化 `cua`）受分级审批保护。

## 验证

- 打包生成 `~/Applications/<Name>.app` 并校验签名。
- 双击启动验证 DSH 连接、主窗口、悬浮窗与核心交互。
