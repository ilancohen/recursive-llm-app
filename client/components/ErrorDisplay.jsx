import React from 'react';

export function ErrorDisplay({ error }) {
  if (!error) return null;

  return (
    <div className="glass-card border border-red-200 rounded-xl p-6 error-glow animate-fade-in-up">
      <div className="flex">
        <div className="flex-shrink-0">
          <svg className="h-6 w-6 text-red-400" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
        </div>
        <div className="ml-4">
          <h3 className="text-lg font-semibold text-red-800">Error</h3>
          <div className="mt-2 text-red-700">{error}</div>
        </div>
      </div>
    </div>
  );
}
