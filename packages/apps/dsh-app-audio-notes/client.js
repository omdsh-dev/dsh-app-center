window.__ModuleLoader__.load({
  id: "dsh-app-audio-notes",
  factory() {
    return {
      name: "dsh-app-audio-notes",
      inject: ['slots', 'locale'],
      apply(ctx) {
        if (typeof document === 'undefined' || document.documentElement.dataset.platform !== 'darwin') {
          return
        }
        ctx.inject?.(['appCenterClient'], (acCtx) => {
          const client = typeof acCtx.get === 'function' ? acCtx.get('appCenterClient') : acCtx.appCenterClient
          if (typeof client?.registerAppPluginBundleConfig === 'function') {
            acCtx.effect(() =>
              client.registerAppPluginBundleConfig({
                packageName: "dsh-app-audio-notes",
                appId: "audio-notes",
                title: "听记",
              }),
            )
          }
        })
      },
    }
  },
})
