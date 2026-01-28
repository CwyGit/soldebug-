'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ErrorAnalyzer from '@/components/ErrorAnalyzer';
import AnalysisResult from '@/components/AnalysisResult';
import FeatureGrid from '@/components/FeatureGrid';
import ProductShowcase from '@/components/ProductShowcase';
import Footer from '@/components/Footer';


// Types
type ErrorType = 'anchor' | 'solana' | 'rust';

interface AnalysisResultData {
  summary: string;
  rootCause: string;
  fixSteps: string[];
  codeExample?: {
    before: string;
    after: string;
  };
}

// Data
const EXAMPLE_ERRORS: Record<ErrorType, string> = {
  anchor: `Error: failed to send transaction: Transaction simulation failed: Error processing Instruction 0: custom program error: 0x1

Program log: AnchorError occurred. Error Code: InstructionMissing. Error Number: 100. Error Message: 8 byte instruction identifier not provided.`,
  solana: `Error: Transaction simulation failed: Attempt to debit an account but found no record of a prior credit.
Program log: Insufficient funds for rent
Program failed to complete: account X needs 0.00203928 SOL (rent-exempt minimum)`,
  rust: `error[E0308]: mismatched types
  --> programs/my-program/src/lib.rs:42:5
   |
42 |     Ok(amount)
   |     ^^^^^^^^^^ expected \`()\`, found \`u64\`
   |`
};

export default function Home() {
  const { t } = useLanguage();

  // State
  const [errorInput, setErrorInput] = useState('');
  const [selectedType, setSelectedType] = useState<ErrorType>('anchor');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisResultData | null>(null);

  // Handlers
  const handleAnalyze = async () => {
    if (!errorInput.trim()) return;

    setIsAnalyzing(true);
    setAnalysis(null);

    // Scroll to results after short delay
    setTimeout(() => {
      const resultsElement = document.getElementById('results-section');
      if (resultsElement) resultsElement.scrollIntoView({ behavior: 'smooth' });
    }, 100);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          errorMessage: errorInput,
          errorType: selectedType,
        }),
      });

      if (!response.ok) {
        throw new Error('Analysis failed');
      }

      const result: AnalysisResultData = await response.json();
      setAnalysis(result);
    } catch (error) {
      console.error('Analysis error:', error);
      setAnalysis({
        summary: t.errorAnalysisFailed,
        rootCause: t.errorConnection,
        fixSteps: [t.fixCheckConnection, t.fixTryAgain],
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const loadExample = (type: ErrorType) => {
    setSelectedType(type);
    setErrorInput(EXAMPLE_ERRORS[type]);
    setAnalysis(null);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-purple-500/30">
      {/* Background Decor */}
      <div className="fixed inset-0 z-0 opacity-40 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-900/40 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[120px] animate-float delay-1000" />
      </div>

      <Header />

      <main className="relative z-10 pt-32 pb-20 px-4">
        <div className="max-w-5xl mx-auto">
          <Hero />

          <ErrorAnalyzer
            errorInput={errorInput}
            setErrorInput={setErrorInput}
            selectedType={selectedType}
            setSelectedType={setSelectedType}
            isAnalyzing={isAnalyzing}
            handleAnalyze={handleAnalyze}
            loadExample={loadExample}
          />

          <div id="results-section">
            {analysis && (
              <AnalysisResult analysis={analysis} />
            )}
          </div>

          {!analysis && (
            <>
              <ProductShowcase />
              <FeatureGrid />
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
