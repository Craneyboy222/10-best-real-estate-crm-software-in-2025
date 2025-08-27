import React from 'react';
import clsx from 'clsx';

interface TooltipProps {
  text: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
  className?: string;
}

const Tooltip: React.FC<TooltipProps> = ({ text, position = 'top', className, children }) => {
  return (
    <div className="relative flex items-center">
      {children}
      <div
        className={clsx(
          'absolute z-10 px-2 py-1 text-xs leading-none text-white bg-black rounded-md shadow-lg',
          {
            'bottom-full mb-2': position === 'top',
            'top-full mt-2': position === 'bottom',
            'right-full mr-2': position === 'left',
            'left-full ml-2': position === 'right'
          },
          className
        )}
      >
        {text}
      </div>
    </div>
  );
};

export default Tooltip;