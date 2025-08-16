import React, { useState, useRef, DragEvent } from 'react';
import { Upload, Image as ImageIcon, X } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
  selectedImage: File | null;
  onClear: () => void;
}

export default function ImageUploader({ onImageSelect, selectedImage, onClear }: ImageUploaderProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0 && files[0].type.startsWith('image/')) {
      onImageSelect(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onImageSelect(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  if (selectedImage) {
    return (
      <div className="relative">
        <div className="relative bg-white rounded-2xl shadow-lg overflow-hidden">
          <img
            src={URL.createObjectURL(selectedImage)}
            alt="Selected"
            className="w-full h-64 sm:h-80 object-cover"
          />
          <button
            onClick={onClear}
            className="absolute top-3 right-3 bg-red-500 hover:bg-red-600 text-white rounded-full p-2 transition-colors duration-200 shadow-lg"
          >
            <X size={16} />
          </button>
        </div>
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600">
            {selectedImage.name} ({(selectedImage.size / 1024 / 1024).toFixed(2)} MB)
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center cursor-pointer transition-all duration-300 ${
        isDragOver
          ? 'border-blue-400 bg-blue-50 scale-105'
          : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />
      
      <div className="flex flex-col items-center space-y-4">
        <div className={`p-4 rounded-full transition-colors duration-300 ${
          isDragOver ? 'bg-blue-100' : 'bg-gray-100'
        }`}>
          {isDragOver ? (
            <ImageIcon size={32} className="text-blue-500" />
          ) : (
            <Upload size={32} className="text-gray-500" />
          )}
        </div>
        
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Upload Your Black & White Photo
          </h3>
          <p className="text-gray-600 text-sm sm:text-base">
            Upload old photos to colorize them with AI
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Best results with black & white photos • JPG, PNG, WEBP up to 10MB
          </p>
        </div>
      </div>
    </div>
  );
}