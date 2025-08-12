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
  const { logs, loading, currentStep, error, startLoop, reset } = useRecursiveLoop();
  const { inputText, setInputText, numIterations, setNumIterations, clearInput } = useFormState();

  const handleStart = () => {
    startLoop(inputText, numIterations);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6 animate-fade-in-up">
      <Header />
      
      <InputForm 
        inputText={inputText}
        setInputText={setInputText}
        numIterations={numIterations}
        setNumIterations={setNumIterations}
        loading={loading}
        onStart={handleStart}
        onReset={reset}
        onClearInput={clearInput}
      />

      <ErrorDisplay error={error} />
      
      <ProgressIndicator 
        loading={loading} 
        currentStep={currentStep} 
        numIterations={numIterations} 
      />

      <ResultsDisplay logs={logs} />

      <Instructions />
    </div>
  );
}
