import React, { InputHTMLAttributes } from 'react';

interface RadioProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Radio: React.FC<RadioProps> = ({ label, ...props }) => (
  <div className="flex items-center mb-4">
    <input
      type="radio"
      {...props}
      className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
    />
    <label htmlFor={props.id} className="ml-2 text-sm font-medium text-gray-700">
      {label}
    </label>
  </div>
);

export default Radio;