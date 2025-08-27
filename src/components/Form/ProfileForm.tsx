import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { profileSchema } from '../../validationSchemas';
import { Button, Input, ErrorText } from '../UI';

const ProfileForm = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(profileSchema),
  });

  const onSubmit = async (data: { username: string; email: string; }) => {
    try {
      // Implement profile update logic here
      console.log('Profile data:', data);
    } catch (error) {
      console.error('Failed to update profile:', error);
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
      {errors.submit && <ErrorText>{errors.submit.message}</ErrorText>}
      <Button type="submit" disabled={isSubmitting} aria-label="Update Profile">
        {isSubmitting ? 'Updating...' : 'Update Profile'}
      </Button>
    </form>
  );
};

export default ProfileForm;
