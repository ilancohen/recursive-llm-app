import React from 'react';
import { LoadingSpinner } from './LoadingSpinner';

export function ProgressIndicator({ loading, currentStep, numIterations }) {
  if (!loading) return null;

  const getStepMessage = () => {
    if (currentStep === 0) return "Starting...";
    return currentStep % 2 === 1 ? "Generating image..." : "Analyzing image...";
  };

  return (
    <div className="border border-blue-200 rounded-lg p-3 bg-blue-50 animate-fade-in-up">
      <div className="flex items-center">
        <LoadingSpinner className="h-4 w-4 text-blue-500 flex-shrink-0" />
        <div className="ml-2">
          <h3 className="text-sm font-semibold text-blue-800">Processing</h3>
          <div className="mt-1 text-blue-700 text-xs">
            <div className="step-indicator-compact">
              Step {currentStep} of {numIterations}
            </div>
            <div className="mt-1">
              {getStepMessage()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
