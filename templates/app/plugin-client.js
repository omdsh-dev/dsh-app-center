window.__ModuleLoader__.load({
  id: 'dsh-app-my-app',
  factory() {
    return {
      name: 'dsh-app-my-app',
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
                packageName: 'dsh-app-my-app',
                appId: 'my-app',
                title: '我的 APP',
              }),
            )
          }
        })
      },
    }
  },
})
