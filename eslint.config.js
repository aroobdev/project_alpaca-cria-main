/* eslint-env node */
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const prettierConfig = require('eslint-config-prettier');

module.exports = defineConfig([
  expoConfig,
  prettierConfig,
  {
    ignores: [
      'dist/*',
      'node_modules/*',
      '.expo/*',
      'ios/*',
      'android/*',
      'app/_ui-kit-preview.tsx',
      'components/rn-chart/*',
    ],
  },
  {
    rules: {
      'react/display-name': 'off',
    },
  },
]);
