import OpenAI from 'openai';
import fs from 'fs';
import path from 'path';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});
const STANDARD_PROMPT = 'Describe this image in as much detail as possible.';
const HYBRID_PROMPT = 'Describe this image in detailed, expressive language. Include key visual elements, but emphasize the atmosphere, emotion, and any symbolic or narrative interpretations it might suggest. The description should be accurate yet evocative—something that could guide an artist to reimagine the scene creatively.';
const CREATIVE_PROMPT = 'Describe the image in a vivid, metaphorical way, focusing on its mood, symbolism, and the story it might suggest. Avoid technical or literal descriptions. Your goal is to inspire a creative reinterpretation of the image as a text prompt for an artist.';

function getPrompt(promptType) {

  switch (promptType) {
    case 'standard':
      return STANDARD_PROMPT;
    case 'hybrid':
      return HYBRID_PROMPT;
    case 'creative':
      return CREATIVE_PROMPT;
  }
}

export async function captionImageWithOpenAI(imagePath, promptType = 'standard') {
  if (!openai.apiKey) {
    throw new Error('OpenAI API key is not configured');
  }

  if (!imagePath) {
    throw new Error('Image path is required');
  }

  if (!fs.existsSync(imagePath)) {
    throw new Error(`Image file not found: ${imagePath}`);
  }

  // Select prompt based on type
  const prompt = getPrompt(promptType);

  try {
    console.log(`Processing image with OpenAI: ${imagePath}`);
    
    // Read image file and determine MIME type
    const imageBuffer = fs.readFileSync(imagePath);
    const ext = path.extname(imagePath).toLowerCase();
    let mimeType;
    
    switch (ext) {
      case '.png':
        mimeType = 'image/png';
        break;
      case '.jpg':
      case '.jpeg':
        mimeType = 'image/jpeg';
        break;
      case '.gif':
        mimeType = 'image/gif';
        break;
      case '.webp':
        mimeType = 'image/webp';
        break;
      default:
        mimeType = 'image/jpeg'; // fallback
    }
    
    // Convert image buffer to base64
    const base64Image = imageBuffer.toString('base64');
    const imageUrl = `data:${mimeType};base64,${base64Image}`;
    
    console.log(`Image MIME type: ${mimeType}, size: ${imageBuffer.length} bytes`);
    
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'user',
          content: [
            { type: 'text', text: prompt },
            { type: 'image_url', image_url: { url: imageUrl } },
          ],
        },
      ],
      max_tokens: 150,
    });

    if (!response.choices || !response.choices[0] || !response.choices[0].message) {
      throw new Error('Invalid response from OpenAI API');
    }

    const caption = response.choices[0].message.content.trim();
    console.log(`Generated caption with OpenAI: ${caption}`);
    
    return caption;
  } catch (error) {
    console.error('Error in OpenAI captionImageWithOpenAI:', error);
    
    // Handle OpenAI package specific errors
    if (error.status === 401) {
      throw new Error('OpenAI API key is invalid or missing');
    }
    
    if (error.status === 429) {
      throw new Error('OpenAI API rate limit exceeded. Please try again later.');
    }
    
    if (error.status === 402 || error.message.includes('quota') || error.message.includes('billing')) {
      throw new Error('OpenAI API quota exceeded or billing issue. Please check your OpenAI account.');
    }
    
    throw new Error(`Failed to caption image with OpenAI: ${error.message}`);
  }
}
