window.__ModuleLoader__.load({
  id: "dsh-app-snap-pilot",
  factory() {
    return {
      name: "dsh-app-snap-pilot",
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
                packageName: "dsh-app-snap-pilot",
                appId: "snap-pilot",
                title: "智能截图",
              }),
            )
          }
        })
      },
    }
  },
})
