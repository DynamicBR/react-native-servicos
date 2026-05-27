const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Adiciona a extensão 'wasm' na lista de arquivos permitidos pelo empacotador
config.resolver.assetExts.push('wasm');

module.exports = config;