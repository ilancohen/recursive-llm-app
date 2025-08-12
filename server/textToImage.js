import 'dotenv/config';
import fetch from 'node-fetch';

const {CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_GATEWAY_ID} = process.env;

export async function generateImageWithCloudflare(prompt) {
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
    throw new Error(`Cloudflare Workers AI error: ${response.status} ${await response.text()}`);
  }
  
  const arrayBuffer = await response.arrayBuffer();
  return Buffer.from(arrayBuffer); // PNG binary
}

export async function processTextToImage(prompt) {
  try {
    const imageBuffer = await generateImageWithCloudflare(prompt);
    
    // Generate a unique filename
    const timestamp = Date.now();
    const filename = `image_${timestamp}.png`;
    const outputPath = `./public/outputs/${filename}`;
    
    // Write the image to file
    const fs = await import('fs');
    fs.writeFileSync(outputPath, imageBuffer);
    
    console.log(`Image generated and saved as: ${filename}`);
    return filename;
  } catch (error) {
    console.error('Error in processTextToImage:', error);
    throw error;
  }
}

