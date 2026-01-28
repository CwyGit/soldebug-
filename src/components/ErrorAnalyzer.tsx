'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useState } from 'react';

type ErrorType = 'anchor' | 'solana' | 'rust';

interface ErrorAnalyzerProps {
    errorInput: string;
    setErrorInput: (val: string) => void;
    selectedType: ErrorType;
    setSelectedType: (type: ErrorType) => void;
    isAnalyzing: boolean;
    handleAnalyze: () => void;
    loadExample: (type: ErrorType) => void;
}

export default function ErrorAnalyzer({
    errorInput,
    setErrorInput,
    selectedType,
    setSelectedType,
    isAnalyzing,
    handleAnalyze,
    loadExample,
}: ErrorAnalyzerProps) {
    const { t } = useLanguage();
    const [isFocused, setIsFocused] = useState(false);

    // Calculate line numbers based on input
    const lineNumbers = errorInput.split('\n').length;
    const lines = Array.from({ length: Math.max(10, lineNumbers) }, (_, i) => i + 1);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
            handleAnalyze();
        }
    };

    return (
        <div className={`relative transition-all duration-700 ${isFocused ? 'scale-105 z-40' : 'scale-100 z-10'}`}>
            {/* Background Glow */}
            <div className={`absolute -inset-1 bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500 rounded-xl blur opacity-20 transition-opacity duration-500 ${isFocused ? 'opacity-40' : 'group-hover:opacity-30'}`} />

            <div className="relative bg-[#1e1e1e] rounded-xl overflow-hidden border border-white/10 shadow-2xl">
                {/* VS Code Title Bar */}
                <div className="bg-[#252526] h-10 flex items-center justify-between px-4 border-b border-[#000]">
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                        <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                        <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                    </div>
                    <div className="text-gray-400 text-xs font-mono flex items-center gap-2">
                        <span className="text-blue-400">error_log.txt</span>
                        <span>—</span>
                        <span>SolDebug Workspace</span>
                    </div>
                    <div className="w-16" /> {/* Spacer for centering */}
                </div>

                {/* Editor Area */}
                <div className="flex h-[400px]">
                    {/* Sidebar / Activity Bar */}
                    <div className="w-12 bg-[#333333] flex flex-col items-center py-4 gap-4 border-r border-[#000]">
                        <div className="w-6 h-6 text-gray-400 hover:text-white cursor-pointer transition-colors">📄</div>
                        <div className="w-6 h-6 text-white border-l-2 border-white pl-3 -ml-3 cursor-pointer">🔍</div>
                        <div className="w-6 h-6 text-gray-400 hover:text-white cursor-pointer transition-colors">📦</div>
                        <div className="w-6 h-6 text-gray-400 hover:text-white cursor-pointer transition-colors">🐛</div>
                    </div>

                    {/* Line Numbers */}
                    <div className="w-12 bg-[#1e1e1e] flex flex-col items-center py-4 text-gray-600 text-xs font-mono select-none border-r border-white/5">
                        {lines.map((line) => (
                            <div key={line} className="h-[24px] leading-[24px]">{line}</div>
                        ))}
                    </div>

                    {/* Main Input Area */}
                    <div className="flex-1 relative flex flex-col bg-[#1e1e1e]">
                        {/* Tabs */}
                        <div className="flex bg-[#252526] overflow-x-auto no-scrollbar">
                            {(['anchor', 'solana', 'rust'] as ErrorType[]).map((type) => (
                                <button
                                    key={type}
                                    onClick={() => setSelectedType(type)}
                                    className={`px-4 py-2 text-xs font-mono border-r border-[#000] flex items-center gap-2 transition-colors ${selectedType === type
                                            ? 'bg-[#1e1e1e] text-purple-300 border-t-2 border-t-purple-500'
                                            : 'bg-[#2d2d2d] text-gray-500 hover:bg-[#2a2a2b]'
                                        }`}
                                >
                                    <span className={selectedType === type ? 'opacity-100' : 'opacity-0'}>•</span>
                                    {type.toUpperCase()}_ERROR
                                </button>
                            ))}
                        </div>

                        <textarea
                            value={errorInput}
                            onChange={(e) => setErrorInput(e.target.value)}
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => setIsFocused(false)}
                            onKeyDown={handleKeyDown}
                            placeholder="// Paste your error log here..."
                            className="flex-1 w-full bg-[#1e1e1e] p-4 text-blue-100 font-mono text-sm leading-[24px] focus:outline-none resize-none placeholder-gray-600 border-none outline-none"
                            spellCheck={false}
                        />

                        {/* Quick Actions overlay */}
                        <div className="absolute bottom-4 right-4 flex gap-2">
                            {(['anchor', 'solana', 'rust'] as ErrorType[]).map((type) => (
                                <button
                                    key={type}
                                    onClick={() => loadExample(type)}
                                    className="bg-[#2d2d2d] hover:bg-[#3d3d3d] text-gray-400 hover:text-white text-xs px-3 py-1.5 rounded border border-white/5 transition-colors font-mono"
                                >
                                    Load {type} Ex
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Status Bar */}
                <div className="h-6 bg-[#007acc] flex items-center justify-between px-3 text-white text-[10px] font-mono">
                    <div className="flex gap-4">
                        <span className="flex items-center gap-1">🚫 0 Errors</span>
                        <span className="flex items-center gap-1">⚠️ 0 Warnings</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <span>Ln {lineNumbers}, Col 1</span>
                        <span>UTF-8</span>
                        <span>log</span>

                        <button
                            onClick={handleAnalyze}
                            disabled={isAnalyzing || !errorInput.trim()}
                            className="bg-white/20 hover:bg-white/30 px-3 py-0.5 rounded-sm transition-colors uppercase font-bold tracking-wider disabled:opacity-50"
                        >
                            {isAnalyzing ? t.analyzingButton : t.analyzeButton}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
