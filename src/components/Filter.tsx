import React from 'react';

interface FilterProps {
  categories: string[];
  onFilterChange: (selectedCategories: string[]) => void;
}

const Filter: React.FC<FilterProps> = ({ categories, onFilterChange }) => {
  const handleCheckboxChange = (category: string) => {
    onFilterChange([category]); // Simplified for demonstration
  };

  return (
    <div aria-label="Filter Options">
      {categories.map((category) => (
        <div key={category}>
          <input
            type="checkbox"
            id={category}
            name={category}
            onChange={() => handleCheckboxChange(category)}
            aria-label={`Filter by ${category}`}
          />
          <label htmlFor={category}>{category}</label>
        </div>
      ))}
    </div>
  );
};

export default Filter;
