import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { productSchema } from '../../validationSchemas';
import { Button, Input, TextArea, ErrorText } from '../UI';

const ProductForm = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(productSchema),
  });

  const onSubmit = async (data: { name: string; features: string; pricing: string }) => {
    try {
      // Implement product submission logic here
      console.log('Product data:', data);
    } catch (error) {
      console.error('Failed to submit product:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Product Name"
        type="text"
        {...register('name')}
        error={errors.name?.message}
        aria-label="Product Name"
      />
      <TextArea
        label="Features"
        {...register('features')}
        error={errors.features?.message}
        aria-label="Features"
      />
      <Input
        label="Pricing"
        type="text"
        {...register('pricing')}
        error={errors.pricing?.message}
        aria-label="Pricing"
      />
      {errors.submit && <ErrorText>{errors.submit.message}</ErrorText>}
      <Button type="submit" disabled={isSubmitting} aria-label="Submit Product">
        {isSubmitting ? 'Submitting...' : 'Submit Product'}
      </Button>
    </form>
  );
};

export default ProductForm;
