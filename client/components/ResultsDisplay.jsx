import React, { useState } from 'react';
import { ImageSkeleton, CaptionSkeleton } from './SkeletonPlaceholder';

export function ResultsDisplay({ logs, currentOperation, currentStep, numIterations }) {
  const [showLogs, setShowLogs] = useState(false);
  
  if (logs.length === 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center text-white/70">
          <div className="text-6xl mb-4">🎨</div>
          <h2 className="text-2xl font-semibold mb-2">Ready to Create</h2>
          <p>Start the loop to see generated images and text appear here</p>
        </div>
      </div>
    );
  }

  // Separate content by type
  const results = [];
  const logMessages = [];
  
  logs.forEach((log, index) => {
    if (typeof log === 'string') {
      logMessages.push({ content: log, index });
    } else if (log && typeof log === 'object') {
      if (log.type === 'caption') {
        // Handle caption objects with model info
        results.push({
          type: 'text',
          content: log.caption,
          model: log.model,
          apiName: log.apiName,
          index,
          step: log.step
        });
      } else if (log.type === 'image') {
        // Handle image objects with model info
        results.push({
          type: 'image',
          content: log.element,
          model: log.model,
          apiName: log.apiName,
          index
        });
      } else {
        // Legacy image element (React element)
        results.push({
          type: 'image',
          content: log,
          index
        });
      }
    }
  });

  // Helper function to get current skeleton title
  const getSkeletonTitle = () => {
    if (currentStep === 0) {
      return "Initial Image";
    } else {
      return currentOperation === 'generating-image' 
        ? `Iteration ${currentStep} - New Image`
        : `Iteration ${currentStep} - Generated Caption`;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-white drop-shadow-lg">Generated Results</h2>
        <button
          onClick={() => setShowLogs(!showLogs)}
          className="px-4 py-2 bg-white/20 backdrop-blur text-white rounded-lg hover:bg-white/30 transition-all duration-300 text-sm"
        >
          {showLogs ? 'Hide' : 'Show'} Logs
        </button>
      </div>

      {/* Main Results Grid */}
      <div className="grid gap-6">
        {results.map((result, index) => (
          <div key={result.index} className="bg-white/95 backdrop-blur-lg rounded-xl p-6 shadow-xl animate-fade-in-up">
            {result.type === 'image' ? (
              <div className="text-center">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">Generated Image</h3>
                  {result.model && (
                    <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                      {result.model}
                    </span>
                  )}
                </div>
                {result.content}
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-800">{result.step} - Generated Caption</h3>
                  {result.model && (
                    <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                      {result.model}
                    </span>
                  )}
                </div>
                <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-blue-500">
                  <p className="text-gray-800 italic text-lg leading-relaxed">"{result.content}"</p>
                </div>
              </div>
            )}
          </div>
        ))}
        
        {/* Show skeleton placeholder when operation is in progress */}
        {currentOperation && (
          currentOperation === 'generating-image' ? (
            <ImageSkeleton title={getSkeletonTitle()} />
          ) : (
            <CaptionSkeleton title={getSkeletonTitle()} />
          )
        )}
      </div>

      {/* Collapsible Logs Section */}
      {showLogs && (
        <div className="bg-black/20 backdrop-blur-lg rounded-xl p-4">
          <h3 className="text-lg font-semibold text-white mb-3">Processing Logs</h3>
          <div className="bg-black/40 rounded-lg p-4 max-h-64 overflow-y-auto custom-scrollbar">
            {logMessages.map((log) => (
              <div key={log.index} className="text-white/80 text-sm py-1 font-mono">
                {log.content}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
