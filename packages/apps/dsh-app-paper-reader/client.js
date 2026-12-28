window.__ModuleLoader__.load({
  id: "dsh-app-paper-reader",
  factory() {
    return {
      name: "dsh-app-paper-reader",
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
                packageName: "dsh-app-paper-reader",
                appId: "paper-reader",
                title: "论文阅读",
              }),
            )
          }
        })
      },
    }
  },
})
