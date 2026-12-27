/** @type {import('@nativescript/core').NativeScriptConfig} */
module.exports = {
  id: 'org.nativescript.CalorieBurnCalculator',
  appPath: 'app',
  appResourcesPath: 'App_Resources',
  android: {
    v8Flags: '--expose_gc',
    markingMode: 'none',
  },
};
