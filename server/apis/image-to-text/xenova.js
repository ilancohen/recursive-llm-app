import { pipeline, env } from '@xenova/transformers';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Get the directory name for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configure transformers environment
env.allowLocalModels = false;
env.allowRemoteModels = true;
env.cacheDir = path.join(__dirname, '../../.cache');

// Set environment variables for better handling
process.env.HF_HUB_DISABLE_TELEMETRY = '1';
process.env.TRANSFORMERS_CACHE = path.join(__dirname, '../../.cache');

// Timeout for model loading (5 minutes)
const MODEL_LOAD_TIMEOUT = 5 * 60 * 1000;

// Cache for the pipeline to avoid reloading
let cachedPipeline = null;

// Utility function to clear cache if needed
export async function clearModelCache() {
  try {
    const cacheDir = path.join(__dirname, '../../.cache');
    if (fs.existsSync(cacheDir)) {
      await fs.promises.rmdir(cacheDir, { recursive: true });
      console.log('Xenova model cache cleared successfully');
    }
    cachedPipeline = null;
  } catch (error) {
    console.error('Failed to clear Xenova model cache:', error);
  }
}

async function initializePipeline() {
  if (cachedPipeline) {
    return cachedPipeline;
  }

  try {
    console.log('Initializing Xenova image-to-text pipeline...');
    
    // Try multiple model options with fallbacks
    const modelOptions = [
      'Xenova/vit-gpt2-image-captioning',
      'nlpconnect/vit-gpt2-image-captioning',
      'microsoft/git-base',
      'microsoft/git-large'
    ];

    for (const model of modelOptions) {
      try {
        console.log(`Attempting to load model: ${model}`);
        
        // Add timeout to model loading
        const modelPromise = pipeline('image-to-text', model, {
          quantized: true,
          retry: 3,
          progress_callback: (progress) => {
            if (progress.status === 'downloading') {
              console.log(`Downloading ${progress.file}: ${Math.round(progress.progress * 100)}%`);
            } else if (progress.status === 'progress') {
              console.log(`Loading ${progress.file}: ${Math.round(progress.progress * 100)}%`);
            }
          }
        });
        
        const timeoutPromise = new Promise((_, reject) => {
          setTimeout(() => reject(new Error(`Model loading timeout after ${MODEL_LOAD_TIMEOUT / 1000}s`)), MODEL_LOAD_TIMEOUT);
        });
        
        cachedPipeline = await Promise.race([modelPromise, timeoutPromise]);
        console.log(`Successfully loaded Xenova model: ${model}`);
        return cachedPipeline;
      } catch (error) {
        console.warn(`Failed to load Xenova model ${model}:`, error.message);
        // Clean up any partial downloads on failure
        if (error.message.includes('timeout')) {
          console.log('Model loading timed out, trying next model...');
        }
        continue;
      }
    }
    
    throw new Error('All Xenova image captioning models failed to load');
  } catch (error) {
    console.error('Xenova pipeline initialization failed:', error);
    throw new Error(`Failed to initialize Xenova image captioning model: ${error.message}`);
  }
}

export async function captionImageWithXenova(imagePath) {
  if (!imagePath) {
    throw new Error('Image path is required.');
  }

  // Check if the path exists
  if (!fs.existsSync(imagePath)) {
    throw new Error(`Image file does not exist: ${imagePath}`);
  }

  try {
    console.log(`Processing image with Xenova: ${imagePath}`);
    
    // Initialize pipeline with retry logic
    const pipe = await initializePipeline();
    
    // Process the image
    const result = await pipe(imagePath);
    
    if (!result || !Array.isArray(result) || result.length === 0) {
      throw new Error('No caption generated from the image');
    }
    
    const caption = result[0].generated_text;
    console.log(`Generated caption with Xenova: ${caption}`);
    
    return caption;
  } catch (error) {
    console.error('Error in Xenova captionImageWithXenova:', error);
    
    // Provide comprehensive fallback responses
    if (error.message.includes('model') || error.message.includes('tokenizer')) {
      throw new Error('Unable to analyze image: Xenova model loading failed. Please try again later.');
    }
    
    if (error.message.includes('network') || error.message.includes('fetch') || error.message.includes('Could not locate')) {
      throw new Error('Unable to analyze image: Network error while loading Xenova model. Please check your internet connection and try again.');
    }
    
    if (error.message.includes('timeout')) {
      throw new Error('Unable to analyze image: Xenova model loading timed out. Please try again later.');
    }
    
    if (error.message.includes('out of memory') || error.message.includes('OOM')) {
      throw new Error('Unable to analyze image: Insufficient memory to process image with Xenova. Please try with a smaller image.');
    }
    
    // Generic fallback for any other errors
    console.error('Unexpected error in Xenova image processing:', error);
    throw new Error('Unable to analyze image with Xenova due to an unexpected error. Please try again later.');
  }
}
