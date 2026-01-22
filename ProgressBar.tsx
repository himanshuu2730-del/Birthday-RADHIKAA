
import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ current, total }) => {
  const progress = (current / total) * 100;

  return (
    <div className="fixed top-8 left-1/2 -translate-x-1/2 w-64 h-1.5 z-50">
      <div className="w-full h-full bg-white/10 rounded-full overflow-hidden backdrop-blur-md border border-white/5">
        <div 
          className="h-full btn-gradient transition-all duration-700 ease-out rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="mt-2 text-center text-[10px] tracking-widest uppercase font-medium text-white/40">
        Step {current} of {total}
      </div>
    </div>
  );
};

export default ProgressBar;
