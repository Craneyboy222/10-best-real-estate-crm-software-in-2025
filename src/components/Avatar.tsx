import React from 'react';
import clsx from 'clsx';

interface AvatarProps {
  src: string;
  alt: string;
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

const sizeClasses = {
  small: 'h-8 w-8',
  medium: 'h-12 w-12',
  large: 'h-16 w-16'
};

const Avatar: React.FC<AvatarProps> = ({ src, alt, size = 'medium', className }) => {
  return (
    <img
      src={src}
      alt={alt}
      className={clsx('rounded-full object-cover', sizeClasses[size], className)}
    />
  );
};

export default Avatar;