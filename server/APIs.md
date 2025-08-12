# API Structure Documentation

This server now supports multiple APIs for both text-to-image and image-to-text operations. Each API is in its own file for better modularity and maintainability.

## Directory Structure

```
server/
  apis/
    image-to-text/
      xenova.js       # Local Xenova/Transformers model
      openai.js       # OpenAI GPT-4 Vision API
    text-to-image/
      cloudflare.js   # Cloudflare Workers AI Stable Diffusion XL
      openai.js       # OpenAI DALL-E 3 API
  imageToText.js      # Main image-to-text handler with API selection
  textToImage.js      # Main text-to-image handler with API selection
  server.js           # Express server
```

## Image-to-Text APIs

### Available APIs:
1. **Xenova** (default) - Local Xenova/Transformers model
   - Offline capable
   - No API key required
   - Slower startup (model download)
   - Requires local file path

2. **OpenAI** - GPT-4 Vision API
   - Requires OpenAI API key
   - Fast and accurate
   - Requires internet connection
   - Works with image URLs

### Configuration:
Set `IMAGE_TO_TEXT_API` environment variable to choose default API:
- `xenova` (default)
- `openai`

## Text-to-Image APIs

### Available APIs:
1. **Cloudflare** (default) - Workers AI Stable Diffusion XL
   - Requires Cloudflare credentials
   - Fast generation
   - 512x512 images
   - Returns image buffer

2. **OpenAI** - DALL-E 3 API
   - Requires OpenAI API key
   - High quality images
   - 1024x1024 images
   - Returns image URL (downloaded automatically)

### Configuration:
Set `TEXT_TO_IMAGE_API` environment variable to choose default API:
- `cloudflare` (default)
- `openai`

## Features

- **Automatic Fallback**: If the primary API fails, the system automatically tries other available APIs
- **Modular Design**: Each API is in its own file with standardized exports
- **Error Handling**: Comprehensive error handling with descriptive messages
- **Environment Configuration**: API selection via environment variables
- **API Discovery**: Functions to list available APIs and their descriptions

## Usage

### Basic Usage (uses default APIs with fallback)
```javascript
import { processImageToText } from './imageToText.js';
import { processTextToImage } from './textToImage.js';

const caption = await processImageToText('/path/to/image.jpg');
const filename = await processTextToImage('A beautiful landscape');
```

### Using Specific APIs
```javascript
import { processImageToTextWithAPI } from './imageToText.js';
import { processTextToImageWithAPI } from './textToImage.js';

const caption = await processImageToTextWithAPI('/path/to/image.jpg', 'openai');
const filename = await processTextToImageWithAPI('A beautiful landscape', 'openai');
```

### Getting Available APIs
```javascript
import { getAvailableAPIs as getImageToTextAPIs } from './imageToText.js';
import { getAvailableAPIs as getTextToImageAPIs } from './textToImage.js';

console.log('Image-to-text APIs:', getImageToTextAPIs());
console.log('Text-to-image APIs:', getTextToImageAPIs());
```

## Environment Variables

Required environment variables depend on which APIs you want to use:

### For OpenAI APIs:
```bash
OPENAI_API_KEY=your_openai_api_key_here
```

### For Cloudflare APIs:
```bash
CLOUDFLARE_API_TOKEN=your_cloudflare_api_token
CLOUDFLARE_ACCOUNT_ID=your_cloudflare_account_id
CLOUDFLARE_GATEWAY_ID=your_cloudflare_gateway_id
```

### API Selection (optional):
```bash
IMAGE_TO_TEXT_API=xenova    # or openai
TEXT_TO_IMAGE_API=cloudflare # or openai
```
