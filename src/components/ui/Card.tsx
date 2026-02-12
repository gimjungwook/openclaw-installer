import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  selected?: boolean;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  selected = false,
  onClick,
}) => {
  const isClickable = onClick !== undefined;
  
  return (
    <div
      className={`bg-gray-800 border rounded-xl p-4 transition-all duration-200 ${
        selected
          ? 'border-blue-500 ring-2 ring-blue-500/20'
          : 'border-gray-700'
      } ${
        isClickable
          ? 'cursor-pointer hover:border-gray-600 hover:bg-gray-750'
          : ''
      } ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

interface CardTitleProps {
  children: React.ReactNode;
  className?: string;
}

export const CardTitle: React.FC<CardTitleProps> = ({ children, className = '' }) => (
  <h3 className={`text-lg font-semibold text-white ${className}`}>{children}</h3>
);

interface CardDescriptionProps {
  children: React.ReactNode;
  className?: string;
}

export const CardDescription: React.FC<CardDescriptionProps> = ({ children, className = '' }) => (
  <p className={`text-sm text-gray-400 mt-1 ${className}`}>{children}</p>
);
