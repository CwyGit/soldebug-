'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function Hero() {
    const { t } = useLanguage();

    return (
        <div className="text-center mb-24 relative perspective-1000">
            {/* Background Glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-purple-600/10 blur-[100px] rounded-full pointer-events-none mix-blend-screen" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-500/10 blur-[80px] rounded-full pointer-events-none mix-blend-screen" />

            {/* Decorative Elements */}
            <div className="absolute top-0 left-10 w-2 h-20 bg-gradient-to-b from-transparent via-purple-500/20 to-transparent blur-[1px]" />
            <div className="absolute bottom-0 right-10 w-2 h-20 bg-gradient-to-b from-transparent via-blue-500/20 to-transparent blur-[1px]" />

            <h2 className="text-5xl md:text-8xl font-bold text-white mb-8 relative z-10 tracking-tighter leading-tight">
                <span className="block text-white mix-blend-difference opacity-90">{t.heroTitlePrefix}</span>
                <span className="relative inline-block mt-2">
                    <span className="absolute -inset-2 bg-gradient-to-r from-purple-600 via-pink-500 to-blue-600 blur-xl opacity-30 animate-pulse" />
                    <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-blue-200 text-glow">
                        {t.heroTitleHighlight}
                    </span>
                    {/* Decorative lines */}
                    <svg className="absolute -bottom-4 left-0 w-full h-2" viewBox="0 0 100 2" preserveAspectRatio="none">
                        <path d="M0 1 L100 1" stroke="url(#lineGradient)" strokeWidth="0.5" strokeDasharray="4 4" />
                        <defs>
                            <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                                <stop offset="0%" stopColor="transparent" />
                                <stop offset="50%" stopColor="#8b5cf6" />
                                <stop offset="100%" stopColor="transparent" />
                            </linearGradient>
                        </defs>
                    </svg>
                </span>
            </h2>

            <p className="text-lg md:text-xl text-blue-100/60 max-w-2xl mx-auto leading-relaxed relative z-10 font-mono">
                <span className="text-purple-500 mr-2">root@solana:~#</span>
                {t.heroSubtitle}
                <span className="animate-pulse ml-1 inline-block w-2.5 h-5 bg-purple-500 align-middle" />
            </p>

            {/* Grid Floor Effect */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 w-[200%] h-[300px] bg-gradient-to-b from-transparent to-purple-900/5 perspective-origin-top transform-style-3d rotate-x-60 pointer-events-none cyber-grid opacity-50" />
        </div>
    );
}
