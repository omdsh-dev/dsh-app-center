import { defineAppPluginHost } from 'dsh-app-center/app-plugin'

const plugin = defineAppPluginHost({
  packageName: "dsh-app-knowledge-studio",
  appId: "knowledge-studio",
  appDir: new URL('./app', import.meta.url),
  version: "2.5.0",
  name: "随记",
})

export const name = plugin.name
export const inject = plugin.inject
export const apply = plugin.apply
export default plugin
