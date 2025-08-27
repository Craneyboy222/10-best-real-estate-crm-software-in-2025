import React from 'react';
import { useForm } from 'react-hook-form';
import { Button, Select } from '../UI';

const FilterForm = () => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data: { category: string }) => {
    // Implement filter logic here
    console.log('Filter category:', data.category);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex space-x-2">
      <Select
        label="Category"
        {...register('category')}
        aria-label="Category Selection"
      >
        {/* Options would be populated dynamically */}
        <option value="all">All</option>
        <option value="crm">CRM</option>
        <option value="analytics">Analytics</option>
      </Select>
      <Button type="submit" aria-label="Filter Button">
        Apply Filter
      </Button>
    </form>
  );
};

export default FilterForm;
