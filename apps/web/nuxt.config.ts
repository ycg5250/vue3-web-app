import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: { enabled: true },
    app: {
        head: {
            script: [
                {
                    async: true,
                    src: 'https://www.googletagmanager.com/gtag/js?id=G-5EPMYBLBCJ',
                },
                {
                    innerHTML: `
                        window.dataLayer = window.dataLayer || [];
                        function gtag(){dataLayer.push(arguments);}
                        gtag('js', new Date());
                        gtag('config', 'G-5EPMYBLBCJ');
                    `,
                },
            ],
        },
    },
    devServer: {
        port: 5173,
    },
    css: ['~/assets/theme.scss', '~/assets/main.css'],
    alias: {
        '@web-types': fileURLToPath(new globalThis.URL('./app/types/index.ts', import.meta.url)),
        '@repo/shared': fileURLToPath(new globalThis.URL('../../packages/shared/src/index.ts', import.meta.url)),
        '@ui': fileURLToPath(new globalThis.URL('../../packages/ui', import.meta.url)),
    },
    vite: {
        plugins: [tailwindcss()],
    },
    modules: ['@nuxtjs/i18n', '@nuxtjs/color-mode'],
    colorMode: {
        classSuffix: '-mode',
        preference: 'system',
        fallback: 'light',
    },
    i18n: {
        defaultLocale: 'zh-CN',
        strategy: 'prefix_except_default',
        detectBrowserLanguage: false,
        langDir: 'locales',
        locales: [
            { code: 'zh-CN', name: '简体中文', file: 'zh-CN.ts' },
            { code: 'zh-TW', name: '繁體中文', file: 'zh-TW.ts' },
            { code: 'en', name: 'English', file: 'en.ts' },
        ],
    },
});
