import React, { useState } from 'react';
import { Sparkles, Camera } from 'lucide-react';
import ImageUploader from './components/ImageUploader';
import ProcessingStage from './components/ProcessingStage';
import ResultDisplay from './components/ResultDisplay';
import useImageProcessing from './hooks/useImageProcessing';

type AppState = 'upload' | 'processing' | 'result';

function App() {
  const [appState, setAppState] = useState<AppState>('upload');
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [processedImageUrl, setProcessedImageUrl] = useState<string>('');
  
  const { processImage, isProcessing, currentStage, progress } = useImageProcessing();

  const handleImageSelect = (file: File) => {
    setSelectedImage(file);
  };

  const handleClearImage = () => {
    setSelectedImage(null);
    if (processedImageUrl) {
      URL.revokeObjectURL(processedImageUrl);
      setProcessedImageUrl('');
    }
  };

  const handleStartProcessing = async () => {
    if (!selectedImage) return;
    
    setAppState('processing');
    try {
      const result = await processImage(selectedImage);
      setProcessedImageUrl(result);
      setAppState('result');
    } catch (error) {
      console.error('Processing failed:', error);
      setAppState('upload');
    }
  };

  const handleDownload = () => {
    if (processedImageUrl) {
      const link = document.createElement('a');
      link.href = processedImageUrl;
      link.download = `enhanced_${selectedImage?.name || 'photo.jpg'}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleStartOver = () => {
    handleClearImage();
    setAppState('upload');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-center space-x-3">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-xl">
              <Camera className="text-white" size={24} />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Photo Colorizer
            </h1>
          </div>
          <p className="text-center text-gray-600 mt-2 text-sm sm:text-base">
            Bring your old black & white photos to life with AI colorization
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 sm:py-12">
        <div className="max-w-4xl mx-auto">
          {appState === 'upload' && (
            <div className="space-y-8">
              <ImageUploader
                onImageSelect={handleImageSelect}
                selectedImage={selectedImage}
                onClear={handleClearImage}
              />
              
              {selectedImage && (
                <div className="text-center">
                  <button
                    onClick={handleStartProcessing}
                    className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    <Sparkles size={24} />
                    <span>Colorize with AI</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {appState === 'processing' && (
            <ProcessingStage
              isProcessing={isProcessing}
              stage={currentStage}
              progress={progress}
            />
          )}

          {appState === 'result' && selectedImage && processedImageUrl && (
            <ResultDisplay
              originalImage={selectedImage}
              processedImageUrl={processedImageUrl}
              onDownload={handleDownload}
              onStartOver={handleStartOver}
            />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 mt-16">
        <div className="container mx-auto px-4 py-8 text-center text-gray-600">
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm">
            {/* <span>✨ Powered by Advanced AI Technology</span> */}
            <span className="hidden sm:inline">•</span>
            {/* <span>🔒 Your photos are processed locally and never stored</span> */}
            <span>⚡ By Ashenkv</span>
            <span className="hidden sm:inline">•</span>
            {/* <span>⚡ Lightning-fast enhancement</span> */}
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;