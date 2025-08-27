import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema } from '../../validationSchemas';
import { useAuth } from '../../context/AuthContext';
import { Button, Input, ErrorText } from '../UI';

const LoginForm = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(loginSchema),
  });
  const navigate = useNavigate();
  const { login } = useAuth();

  const onSubmit = async (data: { username: string; password: string }) => {
    try {
      await login(data);
      navigate('/dashboard');
    } catch (error) {
      console.error('Failed to login:', error);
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
        label="Password"
        type="password"
        {...register('password')}
        error={errors.password?.message}
        aria-label="Password"
      />
      {errors.submit && <ErrorText>{errors.submit.message}</ErrorText>}
      <Button type="submit" disabled={isSubmitting} aria-label="Login">
        {isSubmitting ? 'Logging in...' : 'Login'}
      </Button>
    </form>
  );
};

export default LoginForm;
