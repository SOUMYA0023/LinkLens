'use client';

import { useState } from 'react';
import SafetyBadge from './SafetyBadge';
import { RefreshCw, Copy } from 'lucide-react';

interface ResultCardProps {
  result: any;
  onReanalyze: () => void;
  url: string;
}

export default function ResultCard({ result, onReanalyze, url }: ResultCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl shadow-xl border border-white dark:border-gray-700 p-6">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center space-x-2">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Analysis Results</h2>
          <button
            onClick={handleCopy}
            className="p-1 rounded hover:bg-slate-100 dark:hover:bg-gray-700 transition-colors"
            title="Copy URL"
          >
            {copied ? (
              <span className="text-green-500 text-sm">Copied!</span>
            ) : (
              <Copy className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            )}
          </button>
        </div>
        <button
          onClick={onReanalyze}
          className="flex items-center space-x-1 text-sm px-3 py-1 rounded-lg bg-slate-100 dark:bg-gray-700 hover:bg-slate-200 dark:hover:bg-gray-600 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Re-analyze</span>
        </button>
      </div>

      <div className="mb-6">
        <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">Summary</h3>
        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{result.summary}</p>
      </div>

      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-semibold text-slate-800 dark:text-slate-200">Content Preview</h3>
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            {expanded ? 'Show Less' : 'Show More'}
          </button>
        </div>
        <div className={`text-slate-600 dark:text-slate-400 text-sm ${expanded ? '' : 'line-clamp-3'}`}>
          {result.contentPreview}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">Safety Status</h3>
          <SafetyBadge status={result.safetyStatus} />
        </div>
        <div>
          <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">Confidence Score</h3>
          <div className="flex items-center space-x-2">
            <div className="flex-1 bg-slate-200 dark:bg-gray-700 rounded-full h-2.5">
              <div
                className="bg-indigo-600 h-2.5 rounded-full"
                style={{ width: `${result.confidenceScore}%` }}
              ></div>
            </div>
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {result.confidenceScore}%
            </span>
          </div>
        </div>
      </div>

      <div className="text-xs text-slate-500 dark:text-slate-400">
        <p>URL: {url}</p>
      </div>
    </div>
  );
}