'use client';

import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Header() {
    const { t, language, setLanguage } = useLanguage();

    const toggleLanguage = () => {
        setLanguage(language === 'en' ? 'zh' : 'en');
    };

    return (
        <header className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 animate-fade-in">
            <div className="glass-panel rounded-full px-6 py-3 flex items-center gap-6 md:gap-12 bg-black/60 shadow-2xl shadow-purple-900/10 border border-white/10 backdrop-blur-2xl">
                {/* Logo Section */}
                <div className="flex items-center gap-3 group cursor-pointer">
                    <div className="relative w-8 h-8 flex items-center justify-center">
                        <div className="absolute inset-0 bg-purple-500 rounded-full opacity-0 group-hover:opacity-50 blur-lg transition-opacity duration-500" />
                        <span className="text-xl relative z-10 transform group-hover:rotate-12 transition-transform duration-300">🔍</span>
                    </div>
                    <h1 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white group-hover:from-purple-200 group-hover:to-pink-200 transition-all font-mono tracking-tight">
                        {t.appName}
                    </h1>
                </div>

                {/* Separator */}
                <div className="w-px h-6 bg-white/10 hidden sm:block" />

                {/* Actions Section */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={toggleLanguage}
                        className="hidden sm:flex px-3 py-1.5 rounded-md hover:bg-white/5 text-xs font-mono text-white/60 hover:text-white transition-all items-center gap-2 border border-transparent hover:border-white/10"
                    >
                        <span className="opacity-50">{language === 'en' ? 'EN' : 'ZH'}</span>
                        <span>{language === 'en' ? 'English' : '中文'}</span>
                    </button>

                    <div className="scale-90">
                        <WalletMultiButton className="!bg-[#111] !text-white !font-mono !text-sm !h-9 !rounded-lg !border !border-white/10 hover:!bg-[#222] hover:!border-purple-500/50 transition-all" />
                    </div>
                </div>
            </div>
        </header>
    );
}
