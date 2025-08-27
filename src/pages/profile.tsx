import React from 'react';
import Head from 'next/head';
import { useForm } from 'react-hook-form';
import axios from 'axios';

interface ProfileForm {
  username: string;
  email: string;
}

const ProfilePage: React.FC = () => {
  const { register, handleSubmit, errors } = useForm<ProfileForm>();

  const onSubmit = async (data: ProfileForm) => {
    try {
      await axios.put('/api/users/profile', data);
      alert('Profile updated successfully');
    } catch (error) {
      console.error('Failed to update profile', error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <Head>
        <title>User Profile</title>
      </Head>
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded shadow-md">
        <h1 className="text-xl mb-4">User Profile</h1>
        <div className="mb-4">
          <label htmlFor="username" className="block mb-2">Username</label>
          <input
            id="username"
            name="username"
            type="text"
            ref={register({ required: 'Username is required' })}
            className="w-full p-2 border rounded"
            aria-invalid={errors.username ? 'true' : 'false'}
          />
          {errors.username && <p role="alert" className="text-red-500">{errors.username.message}</p>}
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="block mb-2">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            ref={register({ required: 'Email is required' })}
            className="w-full p-2 border rounded"
            aria-invalid={errors.email ? 'true' : 'false'}
          />
          {errors.email && <p role="alert" className="text-red-500">{errors.email.message}</p>}
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded">
          Update Profile
        </button>
      </form>
    </div>
  );
};

export default ProfilePage;
