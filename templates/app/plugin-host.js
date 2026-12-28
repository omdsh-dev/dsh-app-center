import { defineAppPluginHost } from 'dsh-app-center/app-plugin'

const plugin = defineAppPluginHost({
  packageName: 'dsh-app-my-app',
  appId: 'my-app',
  appDir: new URL('.', import.meta.url),
  version: '0.1.0',
  name: '我的 APP',
})

export const name = plugin.name
export const inject = plugin.inject
export const apply = plugin.apply
export default plugin
