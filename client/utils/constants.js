export const API_ENDPOINTS = {
  TEXT_TO_IMAGE: '/text-to-image',
  IMAGE_TO_TEXT: '/image-to-text'
};

export const FORM_LIMITS = {
  MIN_ITERATIONS: 1,
  MAX_ITERATIONS: 10,
  DEFAULT_ITERATIONS: 3
};

export const MESSAGES = {
  EMPTY_PROMPT_ERROR: "Please enter a prompt to start",
  IMAGE_GENERATION_ERROR: "Image generation failed",
  IMAGE_ANALYSIS_ERROR: "Image analysis failed",
  NO_IMAGE_URL_ERROR: "No image URL returned from server",
  NO_CAPTION_FALLBACK: "No caption generated"
};

export const CSS_CLASSES = {
  GENERATED_IMAGE: "generated-image my-2 max-w-full rounded-lg shadow-lg"
};
