import { defineAppPluginHost } from 'dsh-app-center/app-plugin'

const plugin = defineAppPluginHost({
  packageName: "dsh-app-audio-notes",
  appId: "audio-notes",
  appDir: new URL('./app', import.meta.url),
  version: "1.0.0",
  name: "听记",
})

export const name = plugin.name
export const inject = plugin.inject
export const apply = plugin.apply
export default plugin
