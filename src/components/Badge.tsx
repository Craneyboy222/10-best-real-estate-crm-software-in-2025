import React from 'react';
import clsx from 'clsx';

interface BadgeProps {
  text: string;
  color?: 'red' | 'green' | 'blue' | 'yellow';
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ text, color = 'blue', className }) => {
  const colorClasses = {
    red: 'bg-red-100 text-red-800',
    green: 'bg-green-100 text-green-800',
    blue: 'bg-blue-100 text-blue-800',
    yellow: 'bg-yellow-100 text-yellow-800'
  };

  return (
    <span
      className={clsx(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        colorClasses[color],
        className
      )}
    >
      {text}
    </span>
  );
};

export default Badge;