window.__ModuleLoader__.load({
  id: "dsh-app-flow-pilot",
  factory() {
    return {
      name: "dsh-app-flow-pilot",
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
                packageName: "dsh-app-flow-pilot",
                appId: "flow-pilot",
                title: "智流",
              }),
            )
          }
        })
      },
    }
  },
})
