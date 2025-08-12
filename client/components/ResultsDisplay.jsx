import React from 'react';

export function ResultsDisplay({ logs }) {
  if (logs.length === 0) return null;

  return (
    <div className="glass-card p-8 rounded-xl shadow-2xl animate-fade-in-up">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Results</h2>
      <div className="space-y-4 max-h-96 overflow-y-auto custom-scrollbar">
        {logs.map((log, index) => (
          <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors duration-200">
            {typeof log === 'string' ? (
              <div className="text-gray-800 font-medium">{log}</div>
            ) : (
              log
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
