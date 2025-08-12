import React from 'react';

export function Header() {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold text-white mb-3 drop-shadow-lg">Recursive LLM Loop</h1>
      <p className="text-white/90 text-lg">Generate images from text, then text from images, in a recursive loop</p>
    </div>
  );
}
