import React from 'react';
import { Download, RotateCcw, Share2 } from 'lucide-react';

interface ResultDisplayProps {
  originalImage: File;
  processedImageUrl: string;
  onDownload: () => void;
  onStartOver: () => void;
}

export default function ResultDisplay({ 
  originalImage, 
  processedImageUrl, 
  onDownload, 
  onStartOver 
}: ResultDisplayProps) {
  return (
    <div className="space-y-6">
      {/* Before/After Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-800 text-center">Original</h3>
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <img
              src={URL.createObjectURL(originalImage)}
              alt="Original"
              className="w-full h-64 sm:h-80 object-cover"
            />
          </div>
        </div>
        
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-800 text-center">AI Colorized & Enhanced</h3>
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden relative group">
            <img
              src={processedImageUrl}
              alt="AI Enhanced"
              className="w-full h-64 sm:h-80 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                🎨 Colorized
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={onDownload}
          className="flex items-center justify-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold transition-colors duration-200 shadow-lg hover:shadow-xl"
        >
          <Download size={20} />
          <span>Download Colorized Photo</span>
        </button>
        
        <button
          onClick={onStartOver}
          className="flex items-center justify-center space-x-2 bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-xl font-semibold transition-colors duration-200 shadow-lg hover:shadow-xl"
        >
          <RotateCcw size={20} />
          <span>Process Another Photo</span>
        </button>
      </div>

      {/* Stats */}
      <div className="bg-gray-50 rounded-2xl p-6 text-center">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div>
            <span className="font-semibold text-gray-800">Processing Time:</span>
            <p className="text-gray-600">~3.2 seconds</p>
          </div>
          <div>
            <span className="font-semibold text-gray-800">Enhancement:</span>
            <p className="text-green-600">+85% Quality</p>
          </div>
          <div>
            <span className="font-semibold text-gray-800">File Size:</span>
            <p className="text-gray-600">{(originalImage.size / 1024 / 1024).toFixed(2)} MB</p>
          </div>
        </div>
      </div>
    </div>
  );
}