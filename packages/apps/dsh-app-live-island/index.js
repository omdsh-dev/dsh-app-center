import { defineAppPluginHost } from 'dsh-app-center/app-plugin'

const plugin = defineAppPluginHost({
  packageName: "dsh-app-live-island",
  appId: "live-island",
  appDir: new URL('./app', import.meta.url),
  version: "1.2.1",
  name: "执行悬浮窗",
})

export const name = plugin.name
export const inject = plugin.inject
export const apply = plugin.apply
export default plugin
