import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateImageWithOpenAI(prompt) {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error('OpenAI API key is not configured');
  }

  if (!prompt) {
    throw new Error('Prompt is required');
  }

  try {
    console.log(`Generating image with OpenAI: ${prompt}`);
    
    const response = await openai.images.generate({
      model: 'dall-e-3',
      prompt,
      n: 1,
      size: '1024x1024',
      quality: 'standard', // 'standard' or 'hd'
      style: 'vivid', // 'vivid' or 'natural'
    });

    if (!response.data || !response.data[0] || !response.data[0].url) {
      throw new Error('Invalid response from OpenAI API');
    }

    const imageUrl = response.data[0].url;
    console.log(`Successfully generated image with OpenAI for prompt: ${prompt}`);
    
    return imageUrl;
  } catch (error) {
    console.error('Error in OpenAI generateImageWithOpenAI:', error);
    
    // Handle OpenAI SDK specific errors
    if (error.status === 401) {
      throw new Error('OpenAI API key is invalid or missing');
    }
    
    if (error.status === 429) {
      throw new Error('OpenAI API rate limit exceeded. Please try again later.');
    }
    
    if (error.status === 402 || error.message.includes('quota') || error.message.includes('billing')) {
      throw new Error('OpenAI API quota exceeded or billing issue. Please check your OpenAI account.');
    }
    
    if (error.status === 400 && (error.message.includes('content policy') || error.message.includes('safety'))) {
      throw new Error('Image generation request was rejected due to content policy. Please modify your prompt.');
    }
    
    throw new Error(`Failed to generate image with OpenAI: ${error.message}`);
  }
}
