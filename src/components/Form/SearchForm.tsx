import React from 'react';
import { useForm } from 'react-hook-form';
import { Button, Input } from '../UI';

const SearchForm = () => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data: { query: string }) => {
    // Implement search logic here
    console.log('Search query:', data.query);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex space-x-2">
      <Input
        label="Search"
        type="text"
        {...register('query')}
        aria-label="Search"
      />
      <Button type="submit" aria-label="Search Button">
        Search
      </Button>
    </form>
  );
};

export default SearchForm;
