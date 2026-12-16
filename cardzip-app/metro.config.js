const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
config.resolver.useWatchman = true;
config.resolver.blockList.push(/^(?:dist|dist-validation)(?:[\\/]|$)/);

module.exports = config;