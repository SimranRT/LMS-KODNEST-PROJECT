import React from 'react';

interface VideoProgressBarProps {
  progress: number;
}

export const VideoProgressBar: React.FC<VideoProgressBarProps> = ({ progress }) => {
  return (
    <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
      <div 
        className="bg-emerald-500 h-full transition-all duration-500 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};
