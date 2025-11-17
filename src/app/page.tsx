'use client';

import { useState } from 'react';
import URLForm from '@/components/URLForm';
import ResultCard from '@/components/ResultCard';
import Loader from '@/components/Loader';

export default function Home() {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    
    setLoading(true);
    setError('');
    setResult(null);
    
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url }),
      });
      
      const analysisResult = await response.json();
      
      if (!response.ok) {
        throw new Error(analysisResult.error || 'Failed to analyze URL');
      }
      
      setResult(analysisResult);
      
      // Save to localStorage
      const recentScans = JSON.parse(localStorage.getItem('recentScans') || '[]');
      const newScan = {
        url,
        timestamp: new Date().toISOString(),
        ...analysisResult
      };
      localStorage.setItem('recentScans', JSON.stringify([newScan, ...recentScans].slice(0, 5)));
    } catch (err: any) {
      setError(err.message || 'Failed to analyze the URL. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReanalyze = () => {
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-slate-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <h1 className="text-4xl font-bold text-center mb-2 text-indigo-900 dark:text-indigo-100">LinkLens</h1>
        <p className="text-center text-slate-600 dark:text-slate-300 mb-8">
          Analyze any webpage for content summary and safety
        </p>
        
        {!result ? (
          <>
            <URLForm 
              url={url} 
              setUrl={setUrl} 
              onSubmit={handleSubmit} 
              loading={loading}
            />
            {error && (
              <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-300">
                {error}
              </div>
            )}
          </>
        ) : (
          <ResultCard 
            result={result} 
            onReanalyze={handleReanalyze}
            url={url}
          />
        )}
        
        {loading && <Loader />}
      </div>
    </div>
  );
}