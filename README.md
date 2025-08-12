# Recursive LLM Loop App

A full-stack application that creates a recursive loop between text-to-image and image-to-text AI models.

## 🧠 What It Does

1. You enter a text prompt
2. Cloudflare Workers AI generates an image from the text using Stable Diffusion
3. Hugging Face Transformers generates a caption from the image using BLIP
4. That caption becomes the next prompt
5. This repeats for the number of iterations you specify

## 📦 Project Structure

```
recursive-llm-app/
├── client/                 # React + Vite frontend
│   ├── RecursiveLLMApp.jsx # Main React component
│   ├── index.css           # Tailwind CSS styles
│   └── ...
├── server/                 # Express backend
│   ├── server.js           # Main server file
│   ├── textToImage-new.js  # Cloudflare AI integration
│   └── imageToText.js      # Hugging Face Transformers integration
├── public/outputs/         # Generated images storage
└── package.json           # Consolidated dependencies and scripts
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Set Up Environment Variables

Create a `.env` file in the root directory with your Cloudflare credentials:

```env
CLOUDFLARE_API_TOKEN=your_token_here
CLOUDFLARE_ACCOUNT_ID=your_account_id_here
CLOUDFLARE_GATEWAY_ID=your_gateway_id_here
```

### 3. Start Development Servers

```bash
pnpm dev
```

This single command will start both:
- React dev server (port 5173) with hot reloading
- Express API server (port 3001) with nodemon

### 4. Open the App

Navigate to `http://localhost:5173` in your browser.

## 📜 Available Scripts

- `pnpm dev` - Start both client and server in development mode with hot reloading
- `pnpm dev:client` - Start only the React development server
- `pnpm dev:server` - Start only the Express API server with nodemon
- `pnpm build` - Build the React app for production
- `pnpm start` - Start the production server
- `pnpm preview` - Preview the built app

## 🔧 How It Works

1. **Frontend**: Beautiful React interface built with Tailwind CSS
2. **Backend**: Express.js API that orchestrates the AI models
3. **Text-to-Image**: Uses Cloudflare Workers AI with Stable Diffusion XL
4. **Image-to-Text**: Uses Hugging Face Transformers with BLIP models
5. **Hot Reloading**: Both client and server restart automatically on changes

## 🧪 Example Workflow

Starting prompt: `"A cat flying a spaceship"`

1. **Iteration 1**: Generates image → Caption: "a cat in a cockpit of a spacecraft"
2. **Iteration 2**: Generates image → Caption: "a feline pilot in a futuristic vehicle"
3. **Iteration 3**: And so on...

Watch as your initial idea evolves and transforms through each iteration!

## 🛠 Technical Features

- **Consolidated Build**: Single `package.json` with unified dependency management
- **Concurrent Development**: Client and server start together with one command
- **Proxy Configuration**: Vite dev server proxies API calls to Express server
- **Hot Reloading**: Both frontend and backend restart on file changes
- **Production Ready**: Serves built client files in production mode
- **Error Handling**: Graceful fallbacks for AI model failures

## 📁 Generated Files

- Images are saved in `public/outputs/`
- Accessible via `/outputs/<filename>` endpoint
- Automatic cleanup and unique timestamped filenames

---

MIT License