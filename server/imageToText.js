// Import available image-to-text APIs
import { captionImageWithXenova, clearModelCache as clearXenovaCache } from './apis/image-to-text/xenova.js';
import { captionImageWithOpenAI } from './apis/image-to-text/openai.js';
import fs from 'fs';

// Available APIs configuration
const AVAILABLE_APIS = [
  {
    name: 'xenova',
    handler: captionImageWithXenova,
    requiresPath: true, // This API needs local file path
    description: 'Xenova/Transformers',
    fullDescription: 'Local Xenova/Transformers model (offline capable)'
  },
  {
    name: 'openai',
    handler: captionImageWithOpenAI,
    requiresPath: true, // This API needs local file path (converts to base64 internally)
    description: 'OpenAI GPT-4 Vision API',
    fullDescription: 'OpenAI GPT-4 Vision API (requires API key and internet)'
  }
];

// Default API to use (can be configured via environment variable)
const DEFAULT_API = process.env.IMAGE_TO_TEXT_API || 'openai';

// Utility function to clear all model caches
export async function clearModelCache() {
  console.log('Clearing all image-to-text model caches...');
  await clearXenovaCache();
}

// Function to get available APIs
export function getAvailableAPIs() {
  return AVAILABLE_APIS.map(api => ({
    name: api.name,
    description: api.description
  }));
}

// Function to process image with specific API
export async function processImageToTextWithAPI(imagePath, promptType, apiName = DEFAULT_API) {
  if (!imagePath) {
    throw new Error('Image path is required.');
  }

  // Find the requested API
  const api = AVAILABLE_APIS.find(a => a.name === apiName);
  if (!api) {
    throw new Error(`Unknown API: ${apiName}. Available APIs: ${AVAILABLE_APIS.map(a => a.name).join(', ')}`);
  }

  // Check if the path exists (for APIs that require local files)
  if (api.requiresPath && !fs.existsSync(imagePath)) {
    throw new Error(`Image file does not exist: ${imagePath}`);
  }

  try {
    console.log(`Processing image with ${apiName}: ${imagePath}`);
    
    let inputParam = imagePath;
    
    // For APIs that don't require paths (like OpenAI), convert to URL
    if (!api.requiresPath) {
      // Assuming the image is served from /outputs/ endpoint
      const filename = imagePath.split('/').pop();
      inputParam = `http://localhost:3001/outputs/${filename}`;
    }
    
    const caption = await api.handler(inputParam, promptType);
    console.log(`Generated caption with ${apiName}: ${caption}`);
    
    return { caption, model: api.description, apiName };
  } catch (error) {
    console.error(`Error in processImageToTextWithAPI (${apiName}):`, error);
    throw error;
  }
}

// Main function that tries APIs with fallback
export async function processImageToText(imagePath, promptType, preferredAPI = DEFAULT_API) {
  if (!imagePath) {
    throw new Error('Image path is required.');
  }

  let usedAPI = preferredAPI;
  
  // Try the preferred API first
  try {
    return await processImageToTextWithAPI(imagePath, promptType, preferredAPI);
  } catch (error) {
    console.warn(`Primary API ${preferredAPI} failed:`, error.message);
    
    // Try fallback APIs
    for (const api of AVAILABLE_APIS) {
      if (api.name !== preferredAPI) {
        try {
          console.log(`Trying fallback API: ${api.name}`);
          usedAPI = api.name;
          return await processImageToTextWithAPI(imagePath, api.name);
        } catch (fallbackError) {
          console.warn(`Fallback API ${api.name} failed:`, fallbackError.message);
          continue;
        }
      }
    }
    
    // If all APIs fail, provide a fallback response
    console.error('All image-to-text APIs failed');
    const fallbackModel = AVAILABLE_APIS.find(a => a.name === 'xenova')?.description || 'Fallback model';
    return { 
      caption: 'Unable to analyze image: All available services are currently unavailable. Please try again later.',
      model: fallbackModel,
      apiName: 'fallback'
    };
  }
}
