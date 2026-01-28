'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function Footer() {
    const { t } = useLanguage();

    return (
        <footer className="mt-20 border-t border-white/5 bg-black/20 backdrop-blur-lg">
            <div className="max-w-7xl mx-auto px-6 py-8 text-center">
                <p className="text-white/40 text-sm hover:text-white/60 transition-colors">
                    🏆 {t.footerBuiltFor} · <span className="text-purple-400/60">{t.footerMadeBy}</span>
                </p>
            </div>
        </footer>
    );
}
