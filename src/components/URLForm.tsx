'use client';

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface URLFormProps {
  url: string;
  setUrl: (url: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  loading: boolean;
}

export default function URLForm({ url, setUrl, onSubmit, loading }: URLFormProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl shadow-xl border border-white dark:border-gray-700 p-6">
      <form onSubmit={onSubmit}>
        <div className="flex flex-col space-y-4">
          <div className="flex items-center space-x-2">
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Enter URL to analyze (e.g., https://example.com)"
              className="flex-1 px-4 py-3 rounded-lg border border-slate-300 dark:border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white dark:bg-gray-700 text-slate-900 dark:text-white"
              disabled={loading}
              required
            />
            {url && (
              <button
                type="button"
                onClick={handleCopy}
                className="p-3 rounded-lg bg-slate-100 dark:bg-gray-700 hover:bg-slate-200 dark:hover:bg-gray-600 transition-colors"
                disabled={loading}
              >
                {copied ? (
                  <Check className="w-5 h-5 text-green-500" />
                ) : (
                  <Copy className="w-5 h-5 text-slate-600 dark:text-slate-300" />
                )}
              </button>
            )}
          </div>
          
          <button
            type="submit"
            disabled={loading || !url}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              loading || !url
                ? 'bg-indigo-300 dark:bg-indigo-900 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white'
            }`}
          >
            {loading ? 'Analyzing...' : 'Analyze'}
          </button>
        </div>
      </form>
    </div>
  );
}