import { useState, useEffect } from 'react';
import { FORM_LIMITS } from '../utils/constants';

const STORAGE_KEY = 'recursiveLLMFormState';

// Utility functions for localStorage
const saveToStorage = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.warn('Failed to save form state to localStorage:', error);
  }
};

const loadFromStorage = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Validate and sanitize the loaded data
      return {
        inputText: typeof parsed.inputText === 'string' ? parsed.inputText : '',
        numIterations: 
          typeof parsed.numIterations === 'number' && 
          parsed.numIterations >= FORM_LIMITS.MIN_ITERATIONS && 
          parsed.numIterations <= FORM_LIMITS.MAX_ITERATIONS 
            ? parsed.numIterations 
            : FORM_LIMITS.DEFAULT_ITERATIONS,
        promptType: 
          typeof parsed.promptType === 'string' && 
          ['standard', 'hybrid', 'creative'].includes(parsed.promptType)
            ? parsed.promptType 
            : 'standard'
      };
    }
  } catch (error) {
    console.warn('Failed to load form state from localStorage:', error);
  }
  return null;
};

const clearStorage = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.warn('Failed to clear form state from localStorage:', error);
  }
};

export function useFormState() {
  // Load initial values from localStorage or use defaults
  const savedState = loadFromStorage();
  const [inputText, setInputText] = useState(savedState?.inputText || "");
  const [numIterations, setNumIterations] = useState(savedState?.numIterations || FORM_LIMITS.DEFAULT_ITERATIONS);
  const [promptType, setPromptType] = useState(savedState?.promptType || 'standard');

  // Save to localStorage whenever form state changes
  useEffect(() => {
    const formState = {
      inputText,
      numIterations,
      promptType
    };
    saveToStorage(formState);
  }, [inputText, numIterations, promptType]);

  const clearInput = () => {
    setInputText("");
    setNumIterations(FORM_LIMITS.MIN_ITERATIONS);
    clearStorage();
  };

  return {
    inputText,
    setInputText,
    numIterations,
    setNumIterations,
    clearInput,
    promptType,
    setPromptType
  };
}
