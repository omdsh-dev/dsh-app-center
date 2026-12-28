import { defineAppPluginHost } from 'dsh-app-center/app-plugin'

const plugin = defineAppPluginHost({
  packageName: "dsh-app-rehearsal-coach",
  appId: "rehearsal-coach",
  appDir: new URL('./app', import.meta.url),
  version: "1.1.1",
  name: "实战演练",
})

export const name = plugin.name
export const inject = plugin.inject
export const apply = plugin.apply
export default plugin
