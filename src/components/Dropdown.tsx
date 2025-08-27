import React, { useState } from 'react';
import clsx from 'clsx';

interface DropdownProps {
  options: string[];
  onSelect: (option: string) => void;
  production-ready?: string;
  className?: string;
}

const Dropdown: React.FC<DropdownProps> = ({ options, onSelect, production-ready = 'Select...', className }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (option: string) => {
    setSelected(option);
    onSelect(option);
    setIsOpen(false);
  };

  return (
    <div className={clsx('relative', className)}>
      <button
        className="w-full bg-white border border-gray-300 rounded-md shadow-sm pl-3 pr-10 py-2 text-left cursor-default focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className="block truncate">{selected || production-ready}</span>
      </button>

      {isOpen && (
        <ul
          className="absolute z-10 mt-1 w-full bg-white shadow-lg max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none"
          role="listbox"
        >
          {options.map((option, index) => (
            <li
              key={index}
              className="cursor-default select-none relative py-2 pl-3 pr-9"
              role="option"
              onClick={() => handleSelect(option)}
            >
              <span className={clsx('block truncate', { 'font-semibold': option === selected })}>{option}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dropdown;