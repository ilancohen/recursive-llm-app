import express from 'express';
import path from 'path';
import cors from 'cors';
import bodyParser from 'body-parser';
import { processTextToImage } from './textToImage.js';
import { processImageToText } from './imageToText.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());
app.use('/outputs', express.static(path.resolve('./public/outputs')));

// Serve static files from the client build directory in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.resolve('./client/dist')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.resolve('./client/dist/index.html'));
  });
}

app.post('/text-to-image', async (req, res) => {
  const { prompt } = req.body;
  
  if (!prompt) {
    return res.status(400).send({ error: 'Prompt is required' });
  }

  try {
    const imageResult = await processTextToImage(prompt);
    res.send({ 
      imageUrl: `/outputs/${imageResult.filename}`,
      model: imageResult.model,
      apiName: imageResult.apiName
    });
  } catch (error) {
    console.error('Error generating image:', error);
    res.status(500).send({ 
      error: 'Failed to generate image', 
      details: error.message 
    });
  }
});

app.post('/image-to-text', async (req, res) => {
  const { imageUrl, promptType } = req.body;
  
  if (!imageUrl) {
    return res.status(400).send({ error: 'Image URL is required' });
  }

  try {
    const localPath = path.resolve(`./public/outputs/${path.basename(imageUrl)}`);
    console.log(`Processing image-to-text for: ${localPath}`);
    
    const captionResult = await processImageToText(localPath, promptType);
    
    // Handle fallback responses gracefully
    if (captionResult.caption.includes('Unable to analyze image')) {
      res.status(503).send({ 
        error: 'Image analysis temporarily unavailable',
        caption: 'a computer generated image',
        model: captionResult.model,
        apiName: captionResult.apiName,
        details: 'Model is initializing or unavailable. Using fallback caption.'
      });
    } else {
      res.send({ 
        caption: captionResult.caption,
        model: captionResult.model,
        apiName: captionResult.apiName
      });
    }
  } catch (error) {
    console.error('Error processing image:', error);
    
    // Provide a fallback caption instead of failing completely
    const fallbackCaption = 'a computer generated image';
    
    res.status(503).send({ 
      error: 'Failed to process image', 
      caption: fallbackCaption,
      model: 'Fallback model',
      apiName: 'fallback',
      details: error.message,
      fallback: true
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});