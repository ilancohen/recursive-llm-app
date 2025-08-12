import React from 'react';
import { LoadingSpinner } from './LoadingSpinner';

export function ProgressIndicator({ loading, currentStep, numIterations }) {
  if (!loading) return null;

  const getStepMessage = () => {
    if (currentStep === 0) return "Starting...";
    return currentStep % 2 === 1 ? "Generating image..." : "Analyzing image...";
  };

  return (
    <div className="glass-card border border-blue-200 rounded-xl p-6 animate-fade-in-up">
      <div className="flex items-center">
        <div className="flex-shrink-0">
          <LoadingSpinner className="h-6 w-6 text-blue-500" />
        </div>
        <div className="ml-4">
          <h3 className="text-lg font-semibold text-blue-800">Processing</h3>
          <div className="mt-2 text-blue-700">
            <span className="step-indicator">
              Step {currentStep} of {numIterations}
            </span>
            <span className="ml-3">
              {getStepMessage()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
