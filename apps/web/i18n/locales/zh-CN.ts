export default {
    site: {
        brand: '链上浏览器导航',
        emailLabel: '联系邮箱：',
    },
    nav: {
        home: '首页',
        explorers: '浏览器目录',
        guide: '使用指南',
    },
    language: {
        label: '语言',
        'zh-CN': '中文',
        'zh-TW': '繁體中文',
        en: 'English',
    },
    theme: {
        label: '主题',
        system: '跟随系统',
        light: '浅色',
        dark: '深色',
    },
    home: {
        badge: 'Crypto Explorer Hub',
        title: '主流公链区块链浏览器入口站',
        desc: '收录当前常用的 Bitcoin、Ethereum、Solana、BNB Chain、Arbitrum、Base、Aptos、Sui 等区块链浏览器，点击即可直达。',
        directory: '查看浏览器目录',
        guide: '查看使用指南',
        featuredKicker: '精选入口',
        featuredTitle: '高频使用的主流链浏览器',
        viewAll: '查看全部',
        coverageKicker: '覆盖范围',
        coverageTitle: '主流链统一收录',
        coverageDesc: '把常见 Layer 1、Layer 2、Move 生态和高吞吐链的浏览器地址集中在一个页面中，减少来回搜索。',
        workflowKicker: '使用方式',
        workflowTitle: '一键跳转官方或主流浏览器',
        workflowDesc:
            '进入目录页后，点击对应卡片即可跳转到对应链的浏览器首页，后续再继续按地址、交易哈希或区块高度搜索。',
    },
    directory: {
        badge: 'Explorer Directory',
        title: '主流链浏览器目录',
        desc: '点击卡片即可跳转到对应区块链浏览器。',
        open: '打开浏览器',
    },
    guide: {
        badge: '使用指南',
        title: '如何使用区块链浏览器',
        desc: '如果你刚开始接触链上查询，可以按下面 5 步快速上手。',
        steps: {
            pick: {
                title: '1. 先确认你要查的链',
                desc: '同一个地址或交易哈希通常只能在对应链的浏览器里查看，所以第一步要先确认是 BTC、ETH、SOL 还是其他链。',
            },
            search: {
                title: '2. 输入地址 / 交易哈希 / 区块号',
                desc: '进入浏览器后，把钱包地址、交易哈希、区块高度或合约地址粘贴到搜索框，通常就能直接定位到详情页。',
            },
            check: {
                title: '3. 重点查看状态和明细',
                desc: '优先看交易是否成功、区块确认数、手续费、转账金额、时间戳以及调用的合约方法。',
            },
            network: {
                title: '4. 注意网络和代币标准',
                desc: '同名代币可能存在于多条链上，例如 USDT 在 Ethereum、TRON、Solana 上都可能出现，查询时要确认网络是否一致。',
            },
            security: {
                title: '5. 把浏览器当作链上核验工具',
                desc: '收到转账、核对充值、验证合约地址、查看 NFT 或代币持仓时，都建议以区块链浏览器里的链上记录为准。',
            },
        },
    },
} as const;
