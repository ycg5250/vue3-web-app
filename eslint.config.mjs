import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import pluginVue from 'eslint-plugin-vue';
import prettierConfig from 'eslint-config-prettier';

const isProduction = process.env.NODE_ENV === 'production';

export default [
    {
        ignores: [
            'node_modules/**',
            'dist/**',
            'build/**',
            'coverage/**',
            'public/**',
            '**/*.min.js',
            '**/*.bundle.js',
            '.DS_Store',
            '*.log',
            'apps/web/.nuxt/**',
            'apps/web/.output/**',
        ],
    },
    {
        files: ['*.js', '*.cjs', '*.mjs', '*.ts', '*.mts'],
        languageOptions: {
            globals: {
                module: 'writable',
                require: 'readonly',
                process: 'readonly',
                __dirname: 'readonly',
                __filename: 'readonly',
                URL: 'readonly',
            },
        },
    },
    js.configs.recommended,
    ...tseslint.configs.recommended,
    ...pluginVue.configs['flat/recommended'],
    prettierConfig,
    {
        files: ['**/*.{js,mjs,ts,mts,vue}'],
        languageOptions: {
            ecmaVersion: 2020,
            sourceType: 'module',
            globals: {
                defineNuxtConfig: 'readonly',
                useI18n: 'readonly',
                useLocalePath: 'readonly',
                useSwitchLocalePath: 'readonly',
                useColorMode: 'readonly',
                navigateTo: 'readonly',
                computed: 'readonly',
                ref: 'readonly',
                withDefaults: 'readonly',
                defineProps: 'readonly',
                resolveComponent: 'readonly',
            },
        },
        rules: {
            'vue/multi-word-component-names': 'off',
            'vue/no-v-html': 'off',
            'vue/require-default-prop': 'off',
            'vue/require-prop-types': 'off',
            'vue/max-attributes-per-line': [
                'error',
                {
                    singleline: 3,
                    multiline: 1,
                },
            ],
            'vue/html-self-closing': [
                'error',
                {
                    html: {
                        void: 'always',
                        normal: 'never',
                        component: 'always',
                    },
                },
            ],
            'vue/no-setup-props-reactivity-loss': 'error',
            'vue/component-api-style': ['error', ['script-setup']],
            'no-console': isProduction ? 'warn' : 'off',
            'no-debugger': isProduction ? 'warn' : 'off',
            'no-unused-vars': [
                'warn',
                {
                    vars: 'all',
                    args: 'after-used',
                    argsIgnorePattern: '^_', // 忽略所有以下划线开头的参数
                    varsIgnorePattern: '^_', // 忽略所有以下划线开头的变量
                    ignoreRestSiblings: true,
                },
            ],
            'no-undef': 'error',
            'no-var': 'warn',
            'prefer-const': 'warn',
            'prefer-arrow-callback': 'warn',
            'arrow-spacing': ['error', { before: true, after: true }],
            'comma-dangle': ['error', 'only-multiline'],
            semi: ['error', 'always'],
            quotes: ['error', 'single', { avoidEscape: true, allowTemplateLiterals: true }],
            indent: ['error', 4, { SwitchCase: 1 }],
            'space-before-function-paren': [
                'error',
                {
                    anonymous: 'always',
                    named: 'never',
                    asyncArrow: 'always',
                },
            ],
            'object-curly-spacing': ['error', 'always'],
            'array-bracket-spacing': ['error', 'never'],
            eqeqeq: ['error', 'always', { null: 'ignore' }],
            'no-multiple-empty-lines': ['error', { max: 1, maxEOF: 0 }],
            'eol-last': ['error', 'always'],
        },
    },
    {
        files: ['**/*.vue'],
        languageOptions: {
            parserOptions: {
                parser: tseslint.parser,
            },
        },
        rules: {
            indent: ['error', 2, { SwitchCase: 1 }],
            quotes: ['error', 'double', { avoidEscape: true, allowTemplateLiterals: true }],
        },
    },
    {
        files: ['**/*.{js,mjs}'],
        rules: {
            indent: ['error', 4, { SwitchCase: 1 }],
            quotes: ['error', 'single', { avoidEscape: true, allowTemplateLiterals: true }],
        },
    },
    {
        files: ['**/*.{ts,mts}'],
        rules: {
            indent: ['error', 4, { SwitchCase: 1 }],
            quotes: ['error', 'single', { avoidEscape: true, allowTemplateLiterals: true }],
            'no-undef': 'off',
            'no-unused-vars': 'off',
            '@typescript-eslint/no-unused-vars': [
                'warn',
                {
                    vars: 'all',
                    args: 'after-used',
                    argsIgnorePattern: '^_',
                    varsIgnorePattern: '^_',
                    ignoreRestSiblings: true,
                },
            ],
        },
    },
];
