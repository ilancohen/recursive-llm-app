import { useState } from 'react';
import { FORM_LIMITS } from '../utils/constants';

export function useFormState() {
  const [inputText, setInputText] = useState("");
  const [numIterations, setNumIterations] = useState(FORM_LIMITS.DEFAULT_ITERATIONS);

  const clearInput = () => {
    setInputText("");
    setNumIterations(FORM_LIMITS.MIN_ITERATIONS);
  };

  return {
    inputText,
    setInputText,
    numIterations,
    setNumIterations,
    clearInput
  };
}
