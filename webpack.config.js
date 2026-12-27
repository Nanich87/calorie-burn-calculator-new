const path = require('path');
const webpack = require('@nativescript/webpack');

module.exports = (env) => {
  if (env.android || env.platform === 'android') {
    env.appComponents = [].concat(env.appComponents || [], path.resolve(__dirname, 'app/services/tracking-service.android.js'));
  }

  webpack.init(env);

  webpack.Utils.addCopyRule('**/*.db');

  return webpack.resolveConfig();
};
