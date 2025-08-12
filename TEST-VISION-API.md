# Testing OpenAI Vision API

This directory contains scripts to test the OpenAI Vision API implementation.

## Prerequisites

1. **OpenAI API Key**: Make sure you have an OpenAI API key with vision access
   ```bash
   export OPENAI_API_KEY="your-api-key-here"
   ```

2. **Dependencies**: Make sure all dependencies are installed
   ```bash
   pnpm install
   ```

## Quick Test

### Option 1: Use existing image (if you have one)
```bash
# Test with an existing image
pnpm test:vision path/to/your/image.png
```

### Option 2: Create a test image and test
```bash
# Create a simple test image
pnpm create:test-image

# Test with the created image
pnpm test:vision
```

### Option 3: Manual test with specific image
```bash
# Test with a specific image file
node test-openai-vision.js ./public/outputs/your-image.png
```

## What the Test Does

The test script (`test-openai-vision.js`) will:

1. ✅ Verify OpenAI API key is configured
2. 📁 Find or use specified image file
3. 📊 Display image information (size, type)
4. 🚀 Call the OpenAI Vision API
5. ⏱️ Show response time
6. 📝 Display the generated caption
7. 🔍 Provide helpful error messages and troubleshooting tips

## Expected Output

```
🧪 Testing OpenAI Vision API

📁 Using existing image: test-image.jpg
🖼️  Testing image: /path/to/image.jpg
📊 File size: 45 KB
📄 File type: .jpg

🚀 Calling OpenAI Vision API...

✅ Success!
⏱️  Response time: 1234ms
📝 Caption: "A simple test image with blue background and text saying 'Test Image for AI'."
```

## Troubleshooting

### API Key Issues
- Verify your OpenAI API key is correct
- Check if you have vision API access enabled
- Ensure your account has sufficient credits

### Image Issues
- Supported formats: PNG, JPG, JPEG, GIF, WEBP
- Maximum file size: ~20MB (OpenAI limit)
- Make sure the image file exists and is readable

### Network Issues
- Check your internet connection
- Verify you can reach OpenAI's API endpoints
- Try again if you hit rate limits

## Files

- `test-openai-vision.js` - Main test script
- `create-test-image.js` - Creates a simple test image
- `server/apis/image-to-text/openai.js` - The actual API implementation

## API Implementation Details

The OpenAI Vision API implementation:
- Uses `gpt-4o-mini` model for cost-effective image analysis
- Converts local images to base64 data URLs
- Handles multiple image formats automatically
- Includes comprehensive error handling
- Provides detailed logging for debugging
