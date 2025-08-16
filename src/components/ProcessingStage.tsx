import React from 'react';
import { Loader2, Sparkles, Zap, Palette, Eye, Cpu } from 'lucide-react';

interface ProcessingStageProps {
  isProcessing: boolean;
  stage: string;
  progress: number;
}

export default function ProcessingStage({ isProcessing, stage, progress }: ProcessingStageProps) {
  const stages = [
    { name: 'Analyzing image structure...', icon: Eye },
    { name: 'Detecting objects and faces...', icon: Cpu },
    { name: 'Applying AI colorization...', icon: Palette },
    { name: 'Enhancing details and contrast...', icon: Zap },
    { name: 'Finalizing restoration...', icon: Sparkles },
  ];

  const currentStageIndex = stages.findIndex(s => s.name === stage);
  const IconComponent = stages[currentStageIndex]?.icon || Sparkles;

  if (!isProcessing) return null;

  return (
    <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white text-center">
      <div className="flex flex-col items-center space-y-6">
        <div className="relative">
          <div className="absolute inset-0 animate-ping">
            <IconComponent size={48} className="text-white opacity-50" />
          </div>
          <IconComponent size={48} className="text-white animate-pulse" />
        </div>
        
        <div className="space-y-3 w-full max-w-md">
          <h3 className="text-xl font-semibold">AI Processing in Progress</h3>
          <p className="text-blue-100">{stage}</p>
          
          <div className="w-full bg-blue-400 bg-opacity-30 rounded-full h-2">
            <div
              className="bg-white h-2 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          
          <p className="text-sm text-blue-100">{progress.toFixed(0)}% Complete</p>
        </div>

        <div className="flex items-center space-x-2">
          <Loader2 className="animate-spin" size={16} />
          <span className="text-sm">This may take a few moments...</span>
        </div>
      </div>
    </div>
  );
}