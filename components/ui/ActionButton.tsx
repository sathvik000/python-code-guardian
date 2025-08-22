import React from 'react';
import { LoadingSpinner } from '../Icons';

interface ActionButtonProps {
  onClick: () => void;
  disabled?: boolean;
  loading?: boolean;
  icon: React.ReactNode;
  text: string;
  variant?: 'primary' | 'secondary' | 'success' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  tooltip?: string;
}

const ActionButton: React.FC<ActionButtonProps> = ({
  onClick,
  disabled = false,
  loading = false,
  icon,
  text,
  variant = 'primary',
  size = 'md',
  className = '',
  tooltip
}) => {
  const baseClasses = 'btn-modern flex items-center justify-center transition-all duration-200';
  const variantClasses = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    success: 'btn-success',
    danger: 'btn-danger'
  };
  
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg'
  };

  const isDisabled = disabled || loading;

  return (
    <button
      onClick={onClick}
      disabled={isDisabled}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      title={tooltip}
    >
      {loading ? (
        <LoadingSpinner />
      ) : (
        <span className="mr-2">{icon}</span>
      )}
      <span className={loading ? 'ml-2' : ''}>{text}</span>
    </button>
  );
};

export default ActionButton;
