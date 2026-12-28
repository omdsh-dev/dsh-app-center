window.__ModuleLoader__.load({
  id: "dsh-app-knowledge-studio",
  factory() {
    return {
      name: "dsh-app-knowledge-studio",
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
                packageName: "dsh-app-knowledge-studio",
                appId: "knowledge-studio",
                title: "随记",
              }),
            )
          }
        })
      },
    }
  },
})
