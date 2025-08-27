import React from 'react';

interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
}

const Divider: React.FC<DividerProps> = ({ orientation = 'horizontal' }) => {
  return (
    <div
      className={orientation === 'horizontal' ? 'border-b border-gray-300 my-4' : 'border-l border-gray-300 mx-4'}
      role="separator"
      aria-orientation={orientation}
    />
  );
};

export default Divider;