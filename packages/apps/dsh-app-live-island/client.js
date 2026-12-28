window.__ModuleLoader__.load({
  id: "dsh-app-live-island",
  factory() {
    return {
      name: "dsh-app-live-island",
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
                packageName: "dsh-app-live-island",
                appId: "live-island",
                title: "执行悬浮窗",
              }),
            )
          }
        })
      },
    }
  },
})
