const { shareAll, withModuleFederationPlugin, SharedMappings } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({

  name: 'mf-finanzas',

  exposes: {
    './Component': './projects/mf-finanzas/src/app/app.component.ts',
    './ProductModule': './projects/mf-finanzas/src/products/products.module.ts',
  },

  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
  },
  SharedMappings:["@commons-lib"]
});
