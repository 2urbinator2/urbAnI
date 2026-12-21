const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Erlaubt das Bündeln von .gguf-Dateien als Assets
config.resolver.assetExts.push('gguf');

module.exports = config;