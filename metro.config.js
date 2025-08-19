const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');
const exclusionList = require('metro-config/src/defaults/exclusionList');

const config = getDefaultConfig(__dirname);
config.resolver.alias = { '@': path.resolve(__dirname, './') };
config.resolver.blockList = exclusionList([
  /(^|\/)\.git\//,
  /(^|\/)\.expo\//,
  /(^|\/)\.cache\//,
  /(^|\/)archive\//,
  /(^|\/)docs\//,
  /.*\.sql$/,
  /database-migrations\/.*$/,
  /logs\/.*$/,
  /supabase\/logs\/.*$/,
]);
config.resolver.sourceExts = Array.from(new Set([...config.resolver.sourceExts, 'ts', 'tsx', 'jsx']));
config.resolver.resolverMainFields = ['react-native', 'browser', 'main'];
config.resolver.platforms = ['ios', 'android', 'native', 'web'];
module.exports = config;
