'use client';

import { useLanguage } from '@/contexts/LanguageContext';

interface AnalysisResultProps {
    analysis: {
        summary: string;
        rootCause: string;
        fixSteps: string[];
        codeExample?: {
            before: string;
            after: string;
        };
    };
}

export default function AnalysisResult({ analysis }: AnalysisResultProps) {
    const { t } = useLanguage();

    return (
        <div className="space-y-8 animate-fade-in mt-12 relative">
            {/* Connector Line */}
            <div className="absolute left-8 top-[-40px] bottom-10 w-0.5 bg-gradient-to-b from-purple-500/50 via-blue-500/20 to-transparent hidden md:block" />

            {/* Header Badge */}
            <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 text-purple-300 px-4 py-1.5 rounded-full text-xs font-mono mb-4 animate-fade-in">
                <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                DIAGNOSTIC_REPORT::GENERATED
            </div>

            {/* Summary Section (HUD Style) */}
            <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-red-500/30 to-orange-500/30 rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity" />
                <div className="relative bg-[#0F0F13] border border-white/10 p-6 md:p-8 rounded-2xl">
                    <h3 className="text-xs font-mono text-red-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                        <span className="w-4 h-0.5 bg-red-400" />
                        Critical Error Detected
                    </h3>
                    <p className="text-2xl md:text-3xl font-bold text-white leading-tight">
                        {analysis.summary}
                    </p>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {/* Root Cause (Cyber Card) */}
                <div className="bg-[#0F0F13] border-l-2 border-blue-500 p-6 md:p-8 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <svg className="w-24 h-24 text-blue-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" /></svg>
                    </div>
                    <h4 className="text-blue-400 font-mono text-sm mb-4 uppercase tracking-wider">{t.resultRootCause}</h4>
                    <p className="text-blue-50/80 leading-relaxed text-lg">
                        {analysis.rootCause}
                    </p>
                </div>

                {/* Fix Steps (Checklist) */}
                <div className="bg-[#0F0F13] border-l-2 border-green-500 p-6 md:p-8">
                    <h4 className="text-green-400 font-mono text-sm mb-4 uppercase tracking-wider">{t.resultFixSteps}</h4>
                    <div className="space-y-4">
                        {analysis.fixSteps.map((step, idx) => (
                            <div key={idx} className="flex gap-4 items-start group/step">
                                <div className="mt-1 w-5 h-5 rounded-full border border-green-500/30 flex items-center justify-center group-hover/step:bg-green-500/20 group-hover/step:border-green-500 transition-colors">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                </div>
                                <p className="text-green-50/80 group-hover/step:text-white transition-colors">
                                    {step}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Code Fix (Diff) */}
            {analysis.codeExample && (
                <div className="mt-8 border border-white/10 rounded-xl overflow-hidden bg-[#0a0a0a]">
                    <div className="bg-white/5 px-4 py-2 border-b border-white/5 flex items-center justify-between">
                        <span className="text-xs font-mono text-gray-400">PATCH_PREVIEW</span>
                        <div className="flex gap-2">
                            <span className="w-2 h-2 rounded-full bg-red-500/50" />
                            <span className="w-2 h-2 rounded-full bg-green-500/50" />
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/10">
                        <div className="p-4 bg-red-900/5 relative">
                            <span className="absolute top-2 right-2 text-[10px] font-mono text-red-500/50 select-none">ORIGINAL</span>
                            <pre className="text-sm font-mono text-red-100/70 overflow-x-auto">
                                <code>{analysis.codeExample.before}</code>
                            </pre>
                        </div>
                        <div className="p-4 bg-green-900/5 relative">
                            <span className="absolute top-2 right-2 text-[10px] font-mono text-green-500/50 select-none">PATCHED</span>
                            <pre className="text-sm font-mono text-green-100/90 overflow-x-auto">
                                <code>{analysis.codeExample.after}</code>
                            </pre>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
