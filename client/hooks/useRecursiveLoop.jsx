import { useState } from 'react';
import { API_ENDPOINTS, MESSAGES, CSS_CLASSES } from '../utils/constants';

export function useRecursiveLoop() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [error, setError] = useState(null);
  const [currentOperation, setCurrentOperation] = useState(null); // 'generating-image' | 'analyzing-image' | null

  const startLoop = async (inputText, numIterations, promptType) => {
    if (!inputText.trim()) {
      setError(MESSAGES.EMPTY_PROMPT_ERROR);
      return;
    }

    setLoading(true);
    setError(null);
    setCurrentStep(0);
    let currentText = inputText;
    let logEntries = [];
    let currentImageUrl = null;

    try {
      // Initial step: Text → Image
      setCurrentStep(0);
      setCurrentOperation('generating-image');
      logEntries.push(`Initial step: Prompt: ${currentText}`);
      logEntries.push(`Initial step: Generating image...`);
      setLogs([...logEntries]);
      
      const initialImageResp = await fetch(API_ENDPOINTS.TEXT_TO_IMAGE, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ prompt: currentText })
      });

      if (!initialImageResp.ok) {
        const errorData = await initialImageResp.json();
        throw new Error(`${MESSAGES.IMAGE_GENERATION_ERROR}: ${errorData.error || 'Unknown error'}`);
      }

      const initialImageData = await initialImageResp.json();
      currentImageUrl = initialImageData?.imageUrl;
      
      if (!currentImageUrl) {
        throw new Error(MESSAGES.NO_IMAGE_URL_ERROR);
      }

      logEntries.push(`Initial step: Image created (${initialImageData.model}):`);
      logEntries.push({
        type: 'image',
        element: <img key={`img-initial`} src={currentImageUrl} alt="Generated" className={CSS_CLASSES.GENERATED_IMAGE} />,
        model: initialImageData.model,
        apiName: initialImageData.apiName
      });
      setCurrentOperation(null);
      setLogs([...logEntries]);

      // Now do the iterations: Image → Text → Image
      for (let i = 0; i < numIterations; i++) {
        setCurrentStep(i + 1);
        
        // Image-to-Text call
        setCurrentOperation('analyzing-image');
        logEntries.push(`Iteration ${i + 1}: Analyzing image...`);
        setLogs([...logEntries]);

        const captionResp = await fetch(API_ENDPOINTS.IMAGE_TO_TEXT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ imageUrl: currentImageUrl, promptType })
        });

        if (!captionResp.ok) {
          const errorData = await captionResp.json();
          throw new Error(`${MESSAGES.IMAGE_ANALYSIS_ERROR}: ${errorData.error || 'Unknown error'}`);
        }

        const captionData = await captionResp.json();
        const caption = captionData?.caption || MESSAGES.NO_CAPTION_FALLBACK;

        logEntries.push({
          type: 'caption',
          step: `Iteration ${i + 1}`,
          caption: caption,
          model: captionData.model,
          apiName: captionData.apiName
        });
        setCurrentOperation(null);
        setLogs([...logEntries]);

        // Text-to-Image call
        setCurrentOperation('generating-image');
        logEntries.push(`Iteration ${i + 1}: Generating new image...`);
        setLogs([...logEntries]);
        
        const imageResp = await fetch(API_ENDPOINTS.TEXT_TO_IMAGE, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ prompt: caption })
        });

        if (!imageResp.ok) {
          const errorData = await imageResp.json();
          throw new Error(`${MESSAGES.IMAGE_GENERATION_ERROR}: ${errorData.error || 'Unknown error'}`);
        }

        const imageData = await imageResp.json();
        currentImageUrl = imageData?.imageUrl;
        
        if (!currentImageUrl) {
          throw new Error(MESSAGES.NO_IMAGE_URL_ERROR);
        }

        logEntries.push(`Iteration ${i + 1}: New image created (${imageData.model}):`);
        logEntries.push({
          type: 'image',
          element: <img key={`img-${i}`} src={currentImageUrl} alt="Generated" className={CSS_CLASSES.GENERATED_IMAGE} />,
          model: imageData.model,
          apiName: imageData.apiName
        });
        setCurrentOperation(null);
        setLogs([...logEntries]);
      }

    } catch (error) {
      const errorMessage = `Error: ${error.message}`;
      logEntries.push(errorMessage);
      setLogs([...logEntries]);
      setError(errorMessage);
    }

    setLoading(false);
    setCurrentStep(0);
    setCurrentOperation(null);
  };

  const reset = () => {
    setLogs([]);
    setError(null);
    setCurrentStep(0);
    setLoading(false);
    setCurrentOperation(null);
  };

  return {
    logs,
    loading,
    currentStep,
    currentOperation,
    error,
    startLoop,
    reset
  };
}
