import React from 'react';

type ButtonProps = {
  onClick: () => void;
  children: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
};

const Button: React.FC<ButtonProps> = ({ onClick, children, type = 'button' }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 focus:outline-none"
    >
      {children}
    </button>
  );
};

export default Button;