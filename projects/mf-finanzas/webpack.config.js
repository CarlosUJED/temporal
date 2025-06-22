const { shareAll, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  name: 'mf-finanzas',

  exposes: {
    './Component':      './projects/mf-finanzas/src/app/app.component.ts',
    './ProductsModule': './projects/mf-finanzas/src/app/products/products.module.ts',
    "./UserComponent":  "./projects/mf-finanzas/src/app/user/user.component.ts",
    "./AdminComponent":  "./projects/mf-finanzas/src/app/admin/admin.component.ts",
  },

  shared: {
    ...shareAll({
      singleton: true,
      strictVersion: true,
      requiredVersion: 'auto',
    }),
  },

  // 👇 Escribe esto en minúsculas
  sharedMappings: ['@commons-lib'],
});
