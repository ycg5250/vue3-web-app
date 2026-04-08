export type LocaleCode = 'zh-CN' | 'zh-TW' | 'en';

export type ThemeMode = 'system' | 'light' | 'dark';

export interface FeaturedExplorer {
    name: string;
    url: string;
    badge: string;
}

export interface ExplorerItem {
    chain: string;
    category: string;
    explorer: string;
    url: string;
    desc: string;
}
