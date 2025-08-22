import React from 'react';
import { CheckCircleIcon, ExclamationTriangleIcon, BugAntIcon } from '../Icons';

interface StatusIndicatorProps {
  status: 'success' | 'warning' | 'error' | 'info';
  message: string;
  details?: string;
  actionButton?: {
    text: string;
    onClick: () => void;
  };
}

const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  status,
  message,
  details,
  actionButton
}) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'success':
        return {
          icon: <CheckCircleIcon className="text-green-500" />,
          bgColor: 'bg-green-500/10',
          borderColor: 'border-green-500/30',
          textColor: 'text-green-400'
        };
      case 'warning':
        return {
          icon: <ExclamationTriangleIcon className="text-yellow-500" />,
          bgColor: 'bg-yellow-500/10',
          borderColor: 'border-yellow-500/30',
          textColor: 'text-yellow-400'
        };
      case 'error':
        return {
          icon: <BugAntIcon className="text-red-500" />,
          bgColor: 'bg-red-500/10',
          borderColor: 'border-red-500/30',
          textColor: 'text-red-400'
        };
      default:
        return {
          icon: <CheckCircleIcon className="text-blue-500" />,
          bgColor: 'bg-blue-500/10',
          borderColor: 'border-blue-500/30',
          textColor: 'text-blue-400'
        };
    }
  };

  const config = getStatusConfig();

  return (
    <div className={`p-4 rounded-lg border ${config.bgColor} ${config.borderColor}`}>
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0 mt-0.5">
          {config.icon}
        </div>
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-medium ${config.textColor}`}>
            {message}
          </p>
          {details && (
            <p className="mt-1 text-sm text-gray-400">
              {details}
            </p>
          )}
          {actionButton && (
            <button
              onClick={actionButton.onClick}
              className={`mt-3 text-sm font-medium ${config.textColor} hover:underline`}
            >
              {actionButton.text}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatusIndicator;
