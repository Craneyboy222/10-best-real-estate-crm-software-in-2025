import React from 'react';

interface SortProps {
  options: string[];
  onSortChange: (selectedOption: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, onSortChange }) => {
  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onSortChange(e.target.value);
  };

  return (
    <div aria-label="Sort Options">
      <select onChange={handleSelectChange} className="border p-2 rounded">
        {options.map((option) => (
          <option key={option} value={option} aria-label={`Sort by ${option}`}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Sort;
