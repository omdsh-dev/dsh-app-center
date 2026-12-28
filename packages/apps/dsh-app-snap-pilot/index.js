import { defineAppPluginHost } from 'dsh-app-center/app-plugin'

const plugin = defineAppPluginHost({
  packageName: "dsh-app-snap-pilot",
  appId: "snap-pilot",
  appDir: new URL('./app', import.meta.url),
  version: "1.2.0",
  name: "智能截图",
})

export const name = plugin.name
export const inject = plugin.inject
export const apply = plugin.apply
export default plugin
