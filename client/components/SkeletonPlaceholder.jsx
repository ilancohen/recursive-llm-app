import React from 'react';

export function ImageSkeleton({ title }) {
  return (
    <div className="bg-white/95 backdrop-blur-lg rounded-xl p-6 shadow-xl animate-fade-in-up">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
        <div className="relative">
          {/* Skeleton image placeholder */}
          <div className="w-full h-64 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 bg-size-200 animate-pulse rounded-lg flex items-center justify-center">
            <div className="text-gray-500">
              <svg className="w-12 h-12 mx-auto mb-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
              </svg>
              <p className="text-sm">Generating image...</p>
            </div>
          </div>
          
          {/* Animated overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer rounded-lg"></div>
        </div>
      </div>
    </div>
  );
}

export function CaptionSkeleton({ title }) {
  return (
    <div className="bg-white/95 backdrop-blur-lg rounded-xl p-6 shadow-xl animate-fade-in-up">
      <h3 className="text-lg font-semibold text-gray-800 mb-3">{title}</h3>
      <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-blue-500">
        <div className="space-y-2">
          <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 bg-size-200 animate-pulse rounded w-3/4"></div>
          <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 bg-size-200 animate-pulse rounded w-1/2"></div>
          <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 bg-size-200 animate-pulse rounded w-2/3"></div>
        </div>
        <div className="mt-3 flex items-center text-gray-500 text-sm">
          <svg className="w-4 h-4 mr-2 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Analyzing image...
        </div>
      </div>
    </div>
  );
}
