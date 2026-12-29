import { defineAppPluginHost } from 'dsh-app-center/app-plugin'

const plugin = defineAppPluginHost({
  packageName: "dsh-app-flow-pilot",
  appId: "flow-pilot",
  appDir: new URL('./app', import.meta.url),
  version: "1.2.2",
  name: "智流",
})

export const name = plugin.name
export const inject = plugin.inject
export const apply = plugin.apply
export default plugin
