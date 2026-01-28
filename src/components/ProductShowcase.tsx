'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function ProductShowcase() {
    const { t, language } = useLanguage();

    const benefits = {
        zh: [
            {
                icon: '⚡',
                title: '秒级响应',
                desc: 'AI 分析错误信息，秒级给出解决方案，告别漫长的 Stack Overflow 搜索'
            },
            {
                icon: '🎯',
                title: '精准定位',
                desc: '不仅告诉你"什么错了"，更告诉你"为什么错"和"怎么改"'
            },
            {
                icon: '💻',
                title: '代码对比',
                desc: 'Before/After 代码示例，高亮修改部分，复制粘贴即可修复'
            },
            {
                icon: '🌐',
                title: '双语支持',
                desc: '中英文界面无缝切换，全球开发者都能轻松使用'
            }
        ],
        en: [
            {
                icon: '⚡',
                title: 'Instant Analysis',
                desc: 'AI analyzes errors in seconds. Say goodbye to endless Stack Overflow searches.'
            },
            {
                icon: '🎯',
                title: 'Root Cause Focus',
                desc: 'Not just "what\'s wrong", but "why it\'s wrong" and "how to fix it"'
            },
            {
                icon: '💻',
                title: 'Code Comparison',
                desc: 'Before/After code examples with highlighted changes, ready to copy-paste'
            },
            {
                icon: '🌐',
                title: 'Bilingual',
                desc: 'Seamless EN/ZH switching for developers worldwide'
            }
        ]
    };

    const stats = {
        zh: [
            { value: '3+', label: '支持错误类型' },
            { value: '<5s', label: '平均分析时间' },
            { value: '100%', label: '开源免费' }
        ],
        en: [
            { value: '3+', label: 'Error Types Supported' },
            { value: '<5s', label: 'Average Analysis Time' },
            { value: '100%', label: 'Open Source & Free' }
        ]
    };

    const useCases = {
        zh: [
            {
                title: '🆕 Solana 新手',
                desc: '第一次遇到 "Error: 0x1"？SolDebug 用人话告诉你什么意思'
            },
            {
                title: '⚡ 快速开发',
                desc: '黑客松/项目赶工？节省 80% 的调试时间，专注核心功能'
            },
            {
                title: '📚 学习进阶',
                desc: '不只是修 Bug，更理解 Solana 的运行机制和最佳实践'
            }
        ],
        en: [
            {
                title: '🆕 Solana Beginners',
                desc: 'First time seeing "Error: 0x1"? SolDebug explains it in plain English'
            },
            {
                title: '⚡ Rapid Development',
                desc: 'Hackathon or tight deadline? Save 80% debugging time, focus on core features'
            },
            {
                title: '📚 Level Up',
                desc: 'Not just fixing bugs, but understanding Solana internals and best practices'
            }
        ]
    };

    const currentBenefits = benefits[language];
    const currentStats = stats[language];
    const currentUseCases = useCases[language];

    return (
        <div className="space-y-16 mb-20">
            {/* Stats Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in delay-100">
                {currentStats.map((stat, idx) => (
                    <div key={idx} className="glass-panel glass-panel-hover p-6 text-center rounded-xl">
                        <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400 mb-2">
                            {stat.value}
                        </div>
                        <div className="text-sm text-gray-400">{stat.label}</div>
                    </div>
                ))}
            </div>

            {/* Benefits Grid */}
            <div className="space-y-6">
                <h3 className="text-2xl font-bold text-center text-white">
                    {language === 'zh' ? '✨ 为什么选择 SolDebug' : '✨ Why SolDebug'}
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                    {currentBenefits.map((benefit, idx) => (
                        <div
                            key={idx}
                            className="glass-panel glass-panel-hover p-6 rounded-xl animate-fade-in"
                            style={{ animationDelay: `${idx * 100}ms` }}
                        >
                            <div className="text-4xl mb-4">{benefit.icon}</div>
                            <h4 className="text-lg font-bold text-white mb-2">{benefit.title}</h4>
                            <p className="text-gray-400 text-sm leading-relaxed">{benefit.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Use Cases */}
            <div className="space-y-6">
                <h3 className="text-2xl font-bold text-center text-white">
                    {language === 'zh' ? '🎯 谁需要 Sol Debug' : '🎯 Who Needs SolDebug'}
                </h3>
                <div className="grid md:grid-cols-3 gap-6">
                    {currentUseCases.map((useCase, idx) => (
                        <div
                            key={idx}
                            className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 border border-purple-500/20 p-6 rounded-xl hover:border-purple-500/40 transition-all animate-fade-in"
                            style={{ animationDelay: `${idx * 100}ms` }}
                        >
                            <h4 className="text-lg font-bold text-purple-300 mb-3">{useCase.title}</h4>
                            <p className="text-gray-400 text-sm leading-relaxed">{useCase.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* CTA Section */}
            <div className="glass-panel p-8 rounded-2xl text-center space-y-4 border-2 border-purple-500/30">
                <h3 className="text-2xl font-bold text-white">
                    {language === 'zh' ? '🚀 立即开始调试' : '🚀 Start Debugging Now'}
                </h3>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    {language === 'zh'
                        ? '完全免费，无需注册。在上方输入框粘贴你的错误信息，让 AI 帮你解决问题。'
                        : 'Completely free, no sign-up required. Paste your error message above and let AI solve it for you.'}
                </p>
                <div className="flex gap-4 justify-center flex-wrap">
                    <a
                        href="#analyzer"
                        className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-lg font-semibold transition-all shadow-lg shadow-purple-500/25"
                    >
                        {language === 'zh' ? '👆 开始分析' : '👆 Start Analyzing'}
                    </a>
                    <a
                        href="https://github.com/yourusername/soldebug"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3 glass-panel glass-panel-hover rounded-lg font-semibold transition-all"
                    >
                        {language === 'zh' ? '⭐ GitHub' : '⭐ Star on GitHub'}
                    </a>
                </div>
            </div>
        </div>
    );
}
