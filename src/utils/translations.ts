// 多语言翻译配置
export const translations = {
    zh: {
        appName: 'SolDebug',

        // Hero Section
        heroTitlePrefix: 'AI 驱动的 Solana ',
        heroTitleHighlight: '调试助手',
        heroSubtitle: '将晦涩的报错转化为清晰的解决方案',

        // Error Types
        errorTypeAnchor: '⚓ Anchor 错误',
        errorTypeSolana: '◎ Solana 错误',
        errorTypeRust: '🦀 Rust 错误',

        // Quick Examples
        quickExamplesLabel: '快速示例:',
        loadExample: '加载',

        // Input Section
        inputPlaceholder: '在此粘贴您的错误信息的... (编译错误, 交易失败等)',
        analyzeButton: '🚀 分析错误',
        analyzingButton: '正在分析...',

        // Analysis Results
        resultSummary: '错误摘要',
        resultRootCause: '根本原因',
        resultFixSteps: '修复步骤',
        resultCodeFix: '代码修复',
        labelBefore: '❌ 修改前:',
        labelAfter: '✅ 修改后:',

        // Error States
        errorAnalysisFailed: '分析失败',
        errorConnection: '连接 AI 服务时出错，请重试。',
        fixCheckConnection: '检查网络连接',
        fixTryAgain: '稍后重试',

        // Features
        featureAI: 'AI 智能分析',
        featureAIDesc: '即时获得人类可读的 Solana 错误解释',
        featureCode: '代码建议',
        featureCodeDesc: '通过对比代码示例，准确了解需要修改的地方',
        featureLearn: '边调试边学习',
        featureLearnDesc: '不仅解决表征，更理解根本原因',

        // Footer
        footerBuiltFor: '专为 AI Vibe Hackathon 构建',
        footerMadeBy: '由 Bruce Cao 制作 💜',

        // Common
        language: '语言',
    },

    en: {
        appName: 'SolDebug',

        // Hero Section
        heroTitlePrefix: 'AI-Powered Solana ',
        heroTitleHighlight: 'Debugging',
        heroSubtitle: 'Turn cryptic errors into crystal-clear solutions',

        // Error Types
        errorTypeAnchor: '⚓ Anchor Error',
        errorTypeSolana: '◎ Solana Error',
        errorTypeRust: '🦀 Rust Error',

        // Quick Examples
        quickExamplesLabel: 'Quick examples:',
        loadExample: 'Load',

        // Input Section
        inputPlaceholder: 'Paste your error message here... (compilation errors, transaction failures, etc.)',
        analyzeButton: '🚀 Analyze Error',
        analyzingButton: 'Analyzing with AI...',

        // Analysis Results
        resultSummary: 'Error Summary',
        resultRootCause: 'Root Cause',
        resultFixSteps: 'How to Fix',
        resultCodeFix: 'Code Fix',
        labelBefore: '❌ Before:',
        labelAfter: '✅ After:',

        // Error States
        errorAnalysisFailed: 'Failed to analyze error',
        errorConnection: 'There was an error connecting to the AI service. Please try again.',
        fixCheckConnection: 'Check your internet connection',
        fixTryAgain: 'Try again in a moment',

        // Features
        featureAI: 'AI-Powered Analysis',
        featureAIDesc: 'Get instant human-readable explanations of cryptic Solana errors',
        featureCode: 'Code Suggestions',
        featureCodeDesc: 'See exactly what to change with before/after code examples',
        featureLearn: 'Learn as You Debug',
        featureLearnDesc: 'Understand root causes, not just symptoms',

        // Footer
        footerBuiltFor: 'Built for AI Vibe Hackathon',
        footerMadeBy: 'Made with 💜 by Bruce Cao',

        // Common
        language: 'Language',
    },
};

export type Language = keyof typeof translations;
