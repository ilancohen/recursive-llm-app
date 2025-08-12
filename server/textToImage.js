// Import available text-to-image APIs
import { generateImageWithCloudflare } from './apis/text-to-image/cloudflare.js';
import { generateImageWithOpenAI } from './apis/text-to-image/openai.js';
import fetch from 'node-fetch';
import fs from 'fs';

// Available APIs configuration
const AVAILABLE_APIS = [
  {
    name: 'cloudflare',
    handler: generateImageWithCloudflare,
    returnsBuffer: true, // Returns image buffer directly
    description: 'Cloudflare Workers AI Stable Diffusion XL'
  },
  {
    name: 'openai',
    handler: generateImageWithOpenAI,
    returnsBuffer: false, // Returns image URL
    description: 'OpenAI DALL-E 3',
    fullDescription: 'OpenAI DALL-E 3 (requires API key)'
  }
];

// Default API to use (can be configured via environment variable)
const DEFAULT_API = process.env.TEXT_TO_IMAGE_API || 'openai';

// Function to get available APIs
export function getAvailableAPIs() {
  return AVAILABLE_APIS.map(api => ({
    name: api.name,
    description: api.description
  }));
}

// Helper function to download image from URL
async function downloadImageFromUrl(imageUrl) {
  const response = await fetch(imageUrl);
  if (!response.ok) {
    throw new Error(`Failed to download image: ${response.status} ${response.statusText}`);
  }
  return Buffer.from(await response.arrayBuffer());
}

// Function to generate image with specific API
export async function processTextToImageWithAPI(prompt, apiName = DEFAULT_API) {
  if (!prompt) {
    throw new Error('Prompt is required.');
  }

  // Find the requested API
  const api = AVAILABLE_APIS.find(a => a.name === apiName);
  if (!api) {
    throw new Error(`Unknown API: ${apiName}. Available APIs: ${AVAILABLE_APIS.map(a => a.name).join(', ')}`);
  }

  try {
    console.log(`Generating image with ${apiName}: ${prompt}`);
    
    const result = await api.handler(prompt);
    
    let imageBuffer;
    if (api.returnsBuffer) {
      imageBuffer = result;
    } else {
      // Download the image from URL
      imageBuffer = await downloadImageFromUrl(result);
    }
    
    // Generate a unique filename
    const timestamp = Date.now();
    const filename = `image_${timestamp}.png`;
    const outputPath = `./public/outputs/${filename}`;
    
    // Ensure output directory exists
    const outputDir = './public/outputs';
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    // Write the image to file
    fs.writeFileSync(outputPath, imageBuffer);
    
    console.log(`Image generated with ${apiName} and saved as: ${filename}`);
    return { filename, model: api.description, apiName };
  } catch (error) {
    console.error(`Error in processTextToImageWithAPI (${apiName}):`, error);
    throw error;
  }
}

// Main function that tries APIs with fallback
export async function processTextToImage(prompt, preferredAPI = DEFAULT_API) {
  if (!prompt) {
    throw new Error('Prompt is required.');
  }

  let usedAPI = preferredAPI;
  
  // Try the preferred API first
  try {
    return await processTextToImageWithAPI(prompt, preferredAPI);
  } catch (error) {
    console.warn(`Primary API ${preferredAPI} failed:`, error.message);
    
    // Try fallback APIs
    for (const api of AVAILABLE_APIS) {
      if (api.name !== preferredAPI) {
        try {
          console.log(`Trying fallback API: ${api.name}`);
          usedAPI = api.name;
          return await processTextToImageWithAPI(prompt, api.name);
        } catch (fallbackError) {
          console.warn(`Fallback API ${api.name} failed:`, fallbackError.message);
          continue;
        }
      }
    }
    
    // If all APIs fail, throw the original error
    console.error('All text-to-image APIs failed');
    throw new Error('Unable to generate image: All available services are currently unavailable. Please try again later.');
  }
}

