import React, { TextareaHTMLAttributes } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

const Textarea: React.FC<TextareaProps> = ({ label, ...props }) => (
  <div className="flex flex-col mb-4">
    <label htmlFor={props.id} className="mb-2 text-sm font-medium text-gray-700">
      {label}
    </label>
    <textarea
      {...props}
      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>
);

export default Textarea;