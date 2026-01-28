'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function FeatureGrid() {
    const { t } = useLanguage();

    return (
        <div className="grid md:grid-cols-3 gap-6 mt-20">
            <FeatureCard
                icon="🤖"
                title={t.featureAI}
                desc={t.featureAIDesc}
                delay="delay-100"
            />
            <FeatureCard
                icon="💻"
                title={t.featureCode}
                desc={t.featureCodeDesc}
                delay="delay-200"
            />
            <FeatureCard
                icon="📚"
                title={t.featureLearn}
                desc={t.featureLearnDesc}
                delay="delay-300"
            />
        </div>
    );
}

function FeatureCard({ icon, title, desc, delay }: { icon: string, title: string, desc: string, delay: string }) {
    return (
        <div className={`glass-panel glass-panel-hover p-8 rounded-3xl transition-all duration-300 hover:-translate-y-2 group animate-fade-in ${delay}`}>
            <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300 border border-white/5">
                {icon}
            </div>
            <h3 className="text-white font-bold text-xl mb-3 group-hover:text-purple-300 transition-colors">
                {title}
            </h3>
            <p className="text-white/60 leading-relaxed">
                {desc}
            </p>
        </div>
    );
}
