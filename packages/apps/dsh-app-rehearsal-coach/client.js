window.__ModuleLoader__.load({
  id: "dsh-app-rehearsal-coach",
  factory() {
    return {
      name: "dsh-app-rehearsal-coach",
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
                packageName: "dsh-app-rehearsal-coach",
                appId: "rehearsal-coach",
                title: "实战演练",
              }),
            )
          }
        })
      },
    }
  },
})
