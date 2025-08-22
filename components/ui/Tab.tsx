import React from 'react';

interface TabProps {
  name: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
  hasNotification?: boolean;
  notificationCount?: number;
  disabled?: boolean;
}

const Tab: React.FC<TabProps> = ({
  name,
  icon,
  isActive,
  onClick,
  hasNotification = false,
  notificationCount,
  disabled = false
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        tab-modern relative group
        ${isActive ? 'tab-active' : 'tab-inactive'}
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
      `}
    >
      <div className="flex items-center">
        {icon}
        <span className="ml-2 hidden sm:inline">{name}</span>
      </div>
      
      {hasNotification && (
        <div className="absolute -top-1 -right-1">
          {notificationCount !== undefined ? (
            <span className="flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-500 rounded-full">
              {notificationCount > 99 ? '99+' : notificationCount}
            </span>
          ) : (
            <span className="w-3 h-3 bg-indigo-500 rounded-full border-2 border-gray-800"></span>
          )}
        </div>
      )}
      
      {/* Hover effect */}
      <div className={`
        absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500 transform scale-x-0 
        transition-transform duration-200 group-hover:scale-x-100
        ${isActive ? 'scale-x-100' : ''}
      `}></div>
    </button>
  );
};

export default Tab;
