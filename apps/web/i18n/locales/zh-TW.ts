export default {
    site: {
        brand: '鏈上瀏覽器導航',
        emailLabel: '聯絡信箱：',
    },
    nav: {
        home: '首頁',
        explorers: '瀏覽器目錄',
        guide: '使用指南',
    },
    language: {
        label: '語言',
        'zh-CN': '簡體中文',
        'zh-TW': '繁體中文',
        en: 'English',
    },
    theme: {
        label: '主題',
        system: '跟隨系統',
        light: '淺色',
        dark: '深色',
    },
    home: {
        badge: 'Crypto Explorer Hub',
        title: '主流公鏈區塊鏈瀏覽器入口站',
        desc: '收錄目前常用的 Bitcoin、Ethereum、Solana、BNB Chain、Arbitrum、Base、Aptos、Sui 等區塊鏈瀏覽器，點擊即可直達。',
        directory: '查看瀏覽器目錄',
        guide: '查看使用指南',
        featuredKicker: '精選入口',
        featuredTitle: '高頻使用的主流鏈瀏覽器',
        viewAll: '查看全部',
        coverageKicker: '覆蓋範圍',
        coverageTitle: '主流鏈統一收錄',
        coverageDesc: '把常見 Layer 1、Layer 2、Move 生態與高吞吐鏈的瀏覽器地址集中在同一頁，減少來回搜尋。',
        workflowKicker: '使用方式',
        workflowTitle: '一鍵跳轉官方或主流瀏覽器',
        workflowDesc: '進入目錄頁後，點擊對應卡片即可跳轉到該鏈的瀏覽器首頁，再依地址、交易雜湊或區塊高度繼續搜尋。',
    },
    directory: {
        badge: 'Explorer Directory',
        title: '主流鏈瀏覽器目錄',
        desc: '點擊卡片即可跳轉到對應區塊鏈瀏覽器。',
        open: '打開瀏覽器',
    },
    guide: {
        badge: '使用指南',
        title: '如何使用區塊鏈瀏覽器',
        desc: '如果你剛開始接觸鏈上查詢，可以依照下面 5 步快速上手。',
        steps: {
            pick: {
                title: '1. 先確認要查的鏈',
                desc: '同一個地址或交易雜湊通常只能在對應鏈的瀏覽器中查看，所以第一步要先確認是 BTC、ETH、SOL 還是其他鏈。',
            },
            search: {
                title: '2. 輸入地址 / 交易雜湊 / 區塊號',
                desc: '進入瀏覽器後，把錢包地址、交易雜湊、區塊高度或合約地址貼到搜尋框，通常就能直接定位到詳情頁。',
            },
            check: {
                title: '3. 重點查看狀態和明細',
                desc: '優先看交易是否成功、區塊確認數、手續費、轉帳金額、時間戳以及呼叫的合約方法。',
            },
            network: {
                title: '4. 注意網路和代幣標準',
                desc: '同名代幣可能存在於多條鏈上，例如 USDT 在 Ethereum、TRON、Solana 上都可能出現，查詢時要確認網路是否一致。',
            },
            security: {
                title: '5. 把瀏覽器當作鏈上核驗工具',
                desc: '收到轉帳、核對充值、驗證合約地址、查看 NFT 或代幣持倉時，都建議以區塊鏈瀏覽器中的鏈上紀錄為準。',
            },
        },
    },
} as const;
