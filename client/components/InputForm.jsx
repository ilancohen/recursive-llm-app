import React from 'react';
import { LoadingSpinner } from './LoadingSpinner';
import { FORM_LIMITS } from '../utils/constants';

export function InputForm({ 
  inputText, 
  setInputText, 
  numIterations, 
  setNumIterations, 
  loading, 
  onStart, 
  onReset, 
  onClearInput 
}) {
  return (
    <div className="glass-card p-8 rounded-xl shadow-2xl space-y-6">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          Initial Prompt
        </label>
        <textarea
          className="w-full p-4 border border-gray-300 rounded-lg focus-ring focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          rows={4}
          placeholder="Enter your initial prompt (e.g., 'A cat flying a spaceship')"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          disabled={loading}
        />
      </div>
      
      <div className="flex items-end gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Number of Iterations
          </label>
          <input
            type="number"
            min={FORM_LIMITS.MIN_ITERATIONS}
            max={FORM_LIMITS.MAX_ITERATIONS}
            className="w-28 p-3 border border-gray-300 rounded-lg focus-ring focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={numIterations}
            onChange={(e) => setNumIterations(Number(e.target.value))}
            disabled={loading}
          />
        </div>
        
        <div className="flex gap-3">
          <button
            className="gradient-button px-8 py-3 text-white rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            onClick={onStart}
            disabled={loading || !inputText.trim()}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <LoadingSpinner />
                Processing...
              </span>
            ) : (
              "Start Loop"
            )}
          </button>
          
          <button
            className="px-6 py-3 bg-gray-500 text-white rounded-lg font-semibold hover:bg-gray-600 transition-all duration-300 hover:transform hover:scale-105"
            onClick={onReset}
            disabled={loading}
          >
            Reset
          </button>
          
          <button
            className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-400 transition-all duration-300 hover:transform hover:scale-105"
            onClick={onClearInput}
            disabled={loading}
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
