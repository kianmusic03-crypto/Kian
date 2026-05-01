const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

config.resolver.unstable_enablePackageExports = false;
config.transformer.unstable_transformProfile = 'hermes-stable';

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === 'zustand/middleware' && platform === 'web') {
    return context.resolveRequest(context, 'zustand/middleware.js', platform);
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
