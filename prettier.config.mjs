export default {
    // 基本配置
    printWidth: 120, // 每行最大字符数
    tabWidth: 4, // 缩进空格数
    useTabs: false, // 使用空格而不是 tab
    semi: true, // 语句末尾添加分号
    singleQuote: true, // 使用单引号
    quoteProps: 'as-needed', // 对象属性引号按需添加

    // Vue 相关
    vueIndentScriptAndStyle: false, // Vue 文件中 script 和 style 标签不缩进

    // JSX
    jsxSingleQuote: false, // JSX 使用双引号
    bracketSameLine: false, // 标签闭合括号另起一行 jsxBracketSameLine 已废弃

    // 其他
    // "none" 不尾随 "es5" 在 ES5 中有效的地方添加尾随逗号（对象、数组等），但不在函数参数中添加（默认值） "all" - 尽可能添加尾随逗号，包括函数参数（ES2017+）
    trailingComma: 'es5',
    bracketSpacing: true, // 对象字面量的括号之间打印空格
    arrowParens: 'avoid', // 箭头函数参数只有一个时省略括号

    // 换行符
    endOfLine: 'lf', // 使用 LF 换行符

    // HTML
    htmlWhitespaceSensitivity: 'css', // HTML 空白敏感度

    // 文件范围
    rangeStart: 0,
    rangeEnd: Infinity,

    // 特定文件配置
    overrides: [
        {
            files: ['*.vue', '*.less', '*.css'],
            options: {
                tabWidth: 2,
                singleQuote: false,
            },
        },
        {
            files: '*.js',
            options: {
                tabWidth: 4,
                singleQuote: true,
            },
        },
        {
            files: '*.json',
            options: {
                tabWidth: 2,
            },
        },
        {
            files: '*.md',
            options: {
                proseWrap: 'preserve',
            },
        },
    ],
};
