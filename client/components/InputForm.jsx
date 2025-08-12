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
  onClearInput,
  promptType,
  setPromptType
}) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Initial Prompt
        </label>
        <textarea
          className="w-full p-3 border border-gray-300 rounded-lg focus-ring focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm"
          rows={3}
          placeholder="Enter your initial prompt..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          disabled={loading}
        />
      </div>
      
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Iterations
        </label>
        <input
          type="number"
          min={FORM_LIMITS.MIN_ITERATIONS}
          max={FORM_LIMITS.MAX_ITERATIONS}
          className="w-full p-3 border border-gray-300 rounded-lg focus-ring focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          value={numIterations}
          onChange={(e) => setNumIterations(Number(e.target.value))}
          disabled={loading}
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Prompt Type
        </label>
        <select
          className="w-full p-3 border border-gray-300 rounded-lg focus-ring focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          value={promptType}
          onChange={(e) => setPromptType(e.target.value)}
          disabled={loading}
        >
          <option value="standard">Standard</option>
          <option value="hybrid">Hybrid</option>
          <option value="creative">Creative</option>
        </select>
      </div>
      
      <div className="space-y-2">
        <button
          className="w-full gradient-button px-4 py-3 text-white rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          onClick={onStart}
          disabled={loading || !inputText.trim()}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <LoadingSpinner />
              Processing...
            </span>
          ) : (
            "Start Loop"
          )}
        </button>
        
        <div className="flex gap-2">
          <button
            className="flex-1 px-3 py-2 bg-gray-500 text-white rounded-lg font-medium hover:bg-gray-600 transition-all duration-300 text-sm"
            onClick={onReset}
            disabled={loading}
          >
            Reset
          </button>
          
          <button
            className="flex-1 px-3 py-2 bg-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-400 transition-all duration-300 text-sm"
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
