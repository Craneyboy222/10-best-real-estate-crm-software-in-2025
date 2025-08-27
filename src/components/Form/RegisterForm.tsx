import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema } from '../../validationSchemas';
import { Button, Input, ErrorText } from '../UI';

const RegisterForm = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: { username: string; email: string; password: string }) => {
    try {
      // Implement registration logic here
      console.log('Registered user:', data);
    } catch (error) {
      console.error('Failed to register:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Username"
        type="text"
        {...register('username')}
        error={errors.username?.message}
        aria-label="Username"
      />
      <Input
        label="Email"
        type="email"
        {...register('email')}
        error={errors.email?.message}
        aria-label="Email"
      />
      <Input
        label="Password"
        type="password"
        {...register('password')}
        error={errors.password?.message}
        aria-label="Password"
      />
      {errors.submit && <ErrorText>{errors.submit.message}</ErrorText>}
      <Button type="submit" disabled={isSubmitting} aria-label="Register">
        {isSubmitting ? 'Registering...' : 'Register'}
      </Button>
    </form>
  );
};

export default RegisterForm;
