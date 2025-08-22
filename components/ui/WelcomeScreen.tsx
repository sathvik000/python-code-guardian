import React from 'react';

interface WelcomeScreenProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  actionButton?: {
    text: string;
    onClick: () => void;
    icon?: React.ReactNode;
  };
  features?: string[];
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  icon,
  title,
  description,
  actionButton,
  features
}) => {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center p-8 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-md mx-auto">
        {/* Icon */}
        <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-lg">
          <div className="text-white">
            {icon}
          </div>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-white mb-3 text-gradient">
          {title}
        </h2>

        {/* Description */}
        <p className="text-gray-400 mb-6 leading-relaxed">
          {description}
        </p>

        {/* Features */}
        {features && features.length > 0 && (
          <div className="mb-6">
            <ul className="space-y-2 text-sm text-gray-300">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center justify-center space-x-2">
                  <span className="text-indigo-400">✓</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Action Button */}
        {actionButton && (
          <button
            onClick={actionButton.onClick}
            className="btn-modern btn-primary flex items-center justify-center space-x-2 mx-auto"
          >
            {actionButton.icon && <span>{actionButton.icon}</span>}
            <span>{actionButton.text}</span>
          </button>
        )}

        {/* Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
