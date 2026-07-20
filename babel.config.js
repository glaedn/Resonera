const path = require('path');
const presetDirectory = path.dirname(require.resolve('babel-preset-expo'));
const { expoRouterBabelPlugin } = require(path.join(presetDirectory, 'expo-router-plugin.js'));

module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    // pnpm's virtual store can hide expo-router from the preset's optional
    // dependency probe in dev mode. Run the SDK-pinned transform explicitly.
    plugins: [[expoRouterBabelPlugin, {}, 'resonera-expo-router']],
  };
};
