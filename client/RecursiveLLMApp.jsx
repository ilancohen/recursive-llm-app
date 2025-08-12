import React from "react";
import { useRecursiveLoop } from "./hooks/useRecursiveLoop";
import { useFormState } from "./hooks/useFormState";
import { Header } from "./components/Header";
import { InputForm } from "./components/InputForm";
import { ErrorDisplay } from "./components/ErrorDisplay";
import { ProgressIndicator } from "./components/ProgressIndicator";
import { ResultsDisplay } from "./components/ResultsDisplay";
import { Instructions } from "./components/Instructions";

export default function RecursiveLLMApp() {
  const { logs, loading, currentStep, currentOperation, error, startLoop, reset } = useRecursiveLoop();
  const { inputText, setInputText, numIterations, setNumIterations, clearInput, promptType, setPromptType } = useFormState();

  const handleStart = () => {
    startLoop(inputText, numIterations, promptType);
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-blue-800">
      {/* Fixed Sidebar */}
      <div className="w-80 flex-shrink-0 bg-white/95 backdrop-blur-lg shadow-2xl overflow-y-auto">
        <div className="p-6 space-y-6">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Recursive LLM</h1>
            <p className="text-gray-600 text-sm">Text ↔ Image Loop</p>
          </div>
          
          <InputForm 
            inputText={inputText}
            setInputText={setInputText}
            numIterations={numIterations}
            setNumIterations={setNumIterations}
            loading={loading}
            onStart={handleStart}
            onReset={reset}
            onClearInput={clearInput}
            promptType={promptType}
            setPromptType={setPromptType}
          />

          <ErrorDisplay error={error} />
          
          <ProgressIndicator 
            loading={loading} 
            currentStep={currentStep} 
            numIterations={numIterations} 
          />

          <Instructions />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full p-6 overflow-y-auto">
          <ResultsDisplay logs={logs} currentOperation={currentOperation} currentStep={currentStep} numIterations={numIterations} />
        </div>
      </div>
    </div>
  );
}
