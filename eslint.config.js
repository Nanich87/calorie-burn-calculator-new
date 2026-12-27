'use strict';

const js = require('@eslint/js');
const globals = require('globals');

const nativeScriptGlobals = {
    android: 'readonly',
    androidx: 'readonly',
    java: 'readonly',
    javax: 'readonly',
    org: 'readonly',
    com: 'readonly',
    NSFileManager: 'readonly',
    NSObject: 'readonly',
    UIApplication: 'readonly',
    global: 'readonly',
};

module.exports = [
    {
        ignores: ['node_modules/', 'platforms/', 'hooks/', 'App_Resources/'],
    },
    js.configs.recommended,
    {
        files: ['**/*.js'],
        languageOptions: {
            ecmaVersion: 2022,
            sourceType: 'commonjs',
            globals: {
                ...globals.commonjs,
                ...globals.es2021,
                console: 'readonly',
                setTimeout: 'readonly',
                clearTimeout: 'readonly',
                setInterval: 'readonly',
                clearInterval: 'readonly',
                ...nativeScriptGlobals,
            },
        },
        rules: {
            eqeqeq: ['error', 'always', { null: 'ignore' }],
            'no-var': 'error',
            'prefer-const': 'error',
            'no-empty': ['error', { allowEmptyCatch: true }],
            'no-unused-vars': ['error', { args: 'none', caughtErrors: 'none' }],
        },
    },
    {
        files: ['app/app.js'],
        languageOptions: { sourceType: 'module' },
    },
    {
        files: ['webpack.config.js', 'eslint.config.js', 'nativescript.config.js', 'test/**/*.js'],
        languageOptions: { globals: { ...globals.node } },
    },
];
