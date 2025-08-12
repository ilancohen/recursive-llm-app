import React from 'react';

export function Instructions() {
  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
      <h3 className="text-sm font-bold text-gray-800 mb-3">How it works:</h3>
      <ol className="list-decimal list-inside space-y-1 text-gray-700 text-xs">
        <li>Enter your initial prompt</li>
        <li>Set the number of iterations</li>
        <li>Click "Start Loop" to begin</li>
        <li>Watch text become images</li>
        <li>Then images become text</li>
      </ol>
    </div>
  );
}
