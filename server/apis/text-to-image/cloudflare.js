import 'dotenv/config';
import fetch from 'node-fetch';

const {CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_GATEWAY_ID} = process.env;

export async function generateImageWithCloudflare(prompt) {
  if (!CLOUDFLARE_API_TOKEN || !CLOUDFLARE_ACCOUNT_ID || !CLOUDFLARE_GATEWAY_ID) {
    throw new Error('Cloudflare credentials are not properly configured');
  }

  if (!prompt) {
    throw new Error('Prompt is required');
  }

  try {
    console.log(`Generating image with Cloudflare: ${prompt}`);
    
    const apiUrl = `https://gateway.ai.cloudflare.com/v1/${CLOUDFLARE_ACCOUNT_ID}/${CLOUDFLARE_GATEWAY_ID}/workers-ai/@cf/stabilityai/stable-diffusion-xl-base-1.0`;
    
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${CLOUDFLARE_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt, width: 512, height: 512 }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Cloudflare Workers AI error: ${response.status} ${errorText}`);
    }
    
    const arrayBuffer = await response.arrayBuffer();
    const imageBuffer = Buffer.from(arrayBuffer);
    
    console.log(`Successfully generated image with Cloudflare for prompt: ${prompt}`);
    return imageBuffer; // PNG binary
  } catch (error) {
    console.error('Error in Cloudflare generateImageWithCloudflare:', error);
    
    if (error.message.includes('credentials') || error.message.includes('401')) {
      throw new Error('Cloudflare API credentials are invalid or missing');
    }
    
    if (error.message.includes('rate limit') || error.message.includes('429')) {
      throw new Error('Cloudflare API rate limit exceeded. Please try again later.');
    }
    
    if (error.message.includes('quota') || error.message.includes('billing')) {
      throw new Error('Cloudflare API quota exceeded or billing issue. Please check your Cloudflare account.');
    }
    
    throw new Error(`Failed to generate image with Cloudflare: ${error.message}`);
  }
}
