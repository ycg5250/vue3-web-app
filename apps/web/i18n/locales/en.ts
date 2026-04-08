export default {
    site: {
        brand: 'Chain Explorer Hub',
        emailLabel: 'Email: ',
    },
    nav: {
        home: 'Home',
        explorers: 'Explorer Directory',
        guide: 'Guide',
    },
    language: {
        label: 'Language',
        'zh-CN': 'Chinese',
        'zh-TW': 'Chinese (Traditional)',
        en: 'English',
    },
    theme: {
        label: 'Theme',
        system: 'System',
        light: 'Light',
        dark: 'Dark',
    },
    home: {
        badge: 'Crypto Explorer Hub',
        title: 'A launchpad for mainstream blockchain explorers',
        desc: 'Browse direct links to widely used explorers for Bitcoin, Ethereum, Solana, BNB Chain, Arbitrum, Base, Aptos, Sui, and more.',
        directory: 'Open Explorer Directory',
        guide: 'Open Guide',
        featuredKicker: 'Featured',
        featuredTitle: 'Most frequently used explorer entry points',
        viewAll: 'View all',
        coverageKicker: 'Coverage',
        coverageTitle: 'Mainstream chains in one place',
        coverageDesc:
            'Keep common Layer 1, Layer 2, Move ecosystem, and high-throughput chain explorers in one directory instead of searching each one manually.',
        workflowKicker: 'How to use',
        workflowTitle: 'Jump straight to the right explorer',
        workflowDesc:
            'Open the directory page and click a chain card to jump to its explorer homepage, then search by address, tx hash, or block number.',
    },
    directory: {
        badge: 'Explorer Directory',
        title: 'Mainstream chain explorer directory',
        desc: 'Click a card to open the corresponding blockchain explorer.',
        open: 'Open explorer',
    },
    guide: {
        badge: 'Guide',
        title: 'How to use a blockchain explorer',
        desc: 'If you are new to on-chain lookup, these five steps are the fastest way to get started.',
        steps: {
            pick: {
                title: '1. Confirm which chain you need',
                desc: 'An address or transaction hash usually only makes sense on its own chain, so first identify whether you are checking BTC, ETH, SOL, or another network.',
            },
            search: {
                title: '2. Search by address, tx hash, or block',
                desc: 'After opening the explorer, paste a wallet address, transaction hash, block height, or contract address into the search field to reach the details page.',
            },
            check: {
                title: '3. Read the status and details',
                desc: 'Focus on success status, confirmation count, fee, transferred amount, timestamp, and any contract method that was called.',
            },
            network: {
                title: '4. Watch the network and token standard',
                desc: 'The same token ticker can exist on multiple chains. For example, USDT may exist on Ethereum, TRON, and Solana, so always confirm the network.',
            },
            security: {
                title: '5. Use explorers as your final source of truth',
                desc: 'For transfers, deposits, contract verification, and NFT or token balance checks, the explorer should be your source of record because it reflects the chain directly.',
            },
        },
    },
} as const;
