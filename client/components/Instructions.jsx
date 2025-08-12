import React from 'react';

export function Instructions() {
  return (
    <div className="glass-card p-6 rounded-xl shadow-xl">
      <h3 className="text-xl font-bold text-gray-800 mb-4">How it works:</h3>
      <ol className="list-decimal list-inside space-y-2 text-gray-700">
        <li className="hover:text-blue-600 transition-colors duration-200">Enter your initial prompt</li>
        <li className="hover:text-blue-600 transition-colors duration-200">Set the number of iterations</li>
        <li className="hover:text-blue-600 transition-colors duration-200">Click "Start Loop" to begin the recursive process</li>
        <li className="hover:text-blue-600 transition-colors duration-200">Watch as text becomes images, then images become text</li>
        <li className="hover:text-blue-600 transition-colors duration-200">Each iteration uses the previous caption as the new prompt</li>
      </ol>
    </div>
  );
}
