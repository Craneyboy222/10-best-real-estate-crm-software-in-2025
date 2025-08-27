import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { orderSchema } from '../../validationSchemas';
import { Button, Input, Select, ErrorText } from '../UI';

const OrderForm = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(orderSchema),
  });

  const onSubmit = async (data: { crmId: string; quantity: number; }) => {
    try {
      // Implement order submission logic here
      console.log('Order data:', data);
    } catch (error) {
      console.error('Failed to submit order:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Select
        label="CRM"
        {...register('crmId')}
        error={errors.crmId?.message}
        aria-label="CRM Selection"
      >
        {/* Options would be populated dynamically */}
        <option value="1">CRM 1</option>
        <option value="2">CRM 2</option>
      </Select>
      <Input
        label="Quantity"
        type="number"
        {...register('quantity')}
        error={errors.quantity?.message}
        aria-label="Quantity"
      />
      {errors.submit && <ErrorText>{errors.submit.message}</ErrorText>}
      <Button type="submit" disabled={isSubmitting} aria-label="Submit Order">
        {isSubmitting ? 'Submitting...' : 'Submit Order'}
      </Button>
    </form>
  );
};

export default OrderForm;
