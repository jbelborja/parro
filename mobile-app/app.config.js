const { existsSync } = require('node:fs');
const path = require('node:path');

module.exports = ({ config }) => {
  const firebasePlist = path.join(__dirname, 'GoogleService-Info.plist');
  const plugins = config.plugins || [];
  const firebasePlugins = ['@react-native-firebase/app', '@react-native-firebase/messaging'];

  if (existsSync(firebasePlist)) {
    return config;
  }

  const ios = { ...config.ios };
  delete ios.googleServicesFile;

  return {
    ...config,
    ios,
    plugins: plugins.filter(plugin => {
      const pluginName = Array.isArray(plugin) ? plugin[0] : plugin;
      return !firebasePlugins.includes(pluginName);
    }),
  };
};
