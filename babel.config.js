module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'babel-plugin-root-import',
      {
        rootPathSuffix: './',
        rootPathPrefix: 'root/',
      },
    ],
  ],
  "ignore": ["node_modules"] // node_modules는 무시하도록 설정
};
