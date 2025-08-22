import React from 'react';
import { LoadingSpinner } from '../Icons';

interface LoadingOverlayProps {
  message: string;
  progress?: number;
  onCancel?: () => void;
}

const LoadingOverlay: React.FC<LoadingOverlayProps> = ({
  message,
  progress,
  onCancel
}) => {
  return (
    <div className="flex flex-col items-center justify-center h-full bg-gray-900/80 backdrop-blur-sm">
      <div className="card-modern text-center max-w-md mx-4">
        <div className="flex justify-center mb-4">
          <LoadingSpinner />
        </div>
        
        <h3 className="text-lg font-semibold text-white mb-2">Processing...</h3>
        <p className="text-gray-400 mb-4">{message}</p>
        
        {progress !== undefined && (
          <div className="w-full bg-gray-700 rounded-full h-2 mb-4">
            <div
              className="bg-indigo-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${Math.max(0, Math.min(100, progress))}%` }}
            ></div>
          </div>
        )}
        
        {onCancel && (
          <button
            onClick={onCancel}
            className="btn-modern btn-secondary text-sm"
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  );
};

export default LoadingOverlay;
