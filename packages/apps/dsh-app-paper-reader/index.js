import { defineAppPluginHost } from 'dsh-app-center/app-plugin'

const plugin = defineAppPluginHost({
  packageName: "dsh-app-paper-reader",
  appId: "paper-reader",
  appDir: new URL('./app', import.meta.url),
  version: "2.6.2",
  name: "论文阅读",
})

export const name = plugin.name
export const inject = plugin.inject
export const apply = plugin.apply
export default plugin
