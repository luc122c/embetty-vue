import eslintJs from '@eslint/js';
import eslintPluginVitest from '@vitest/eslint-plugin';
import eslintPluginPackageJson from 'eslint-plugin-package-json';
import eslintPluginVue from 'eslint-plugin-vue';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import vueParser from 'vue-eslint-parser';

export default [
  {
    ignores: ['node_modules/', 'dist/']
  },
  eslintJs.configs.recommended,
  ...eslintPluginVue.configs['flat/recommended'],
  ...tseslint.configs.recommended,
  {
    files: ['**/*.vue'],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: tseslint.parser
      }
    }
  },
  eslintPluginPackageJson.configs.recommended,
  {
    files: ['*.config.js'],
    languageOptions: {
      globals: {
        ...globals.node
      }
    }
  },
  {
    ...eslintPluginVitest.configs.recommended,
    files: ['tests/**/*.ts'],
    rules: {
      ...eslintPluginVitest.configs.recommended.rules,
      // createApp({}) in tests is not a component definition
      'vue/one-component-per-file': 'off'
    }
  },
  {
    languageOptions: {
      globals: {
        ...globals.browser
      }
    },
    rules: {
      'no-console': process.env.NODE_ENV === 'production' ? 'error' : 'off',
      'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'off',
      'no-unused-vars': ['error', { 'args': 'none' }],
      // the migration still has a few intentional anys (untyped API payloads)
      '@typescript-eslint/no-explicit-any': 'warn',
      'semi': 'error',
      'no-trailing-spaces': 'error',
      'comma-dangle': ['error', 'never'],
      'quotes': ['error', 'single'],
      'no-template-curly-in-string': 'error',
      'vue/max-attributes-per-line': ['error', { 'singleline': 3 }],
      'vue/html-closing-bracket-newline': ['error', { singleline: 'never', multiline: 'never'}],
      'vue/html-closing-bracket-spacing': 'error',
      'vue/prop-name-casing': 'error'
    }
  }
];
