import React from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useRouter } from 'next/router';
import Head from 'next/head';

interface RegisterForm {
  username: string;
  email: string;
  password: string;
}

const RegisterPage: React.FC = () => {
  const { register, handleSubmit, errors } = useForm<RegisterForm>();
  const router = useRouter();

  const onSubmit = async (data: RegisterForm) => {
    try {
      await axios.post('/api/users/register', data);
      router.push('/login');
    } catch (error) {
      console.error('Registration failed', error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <Head>
        <title>Register</title>
      </Head>
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded shadow-md">
        <h1 className="text-xl mb-4">Register</h1>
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
        <div className="mb-4">
          <label htmlFor="password" className="block mb-2">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            ref={register({ required: 'Password is required' })}
            className="w-full p-2 border rounded"
            aria-invalid={errors.password ? 'true' : 'false'}
          />
          {errors.password && <p role="alert" className="text-red-500">{errors.password.message}</p>}
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded">
          Register
        </button>
      </form>
    </div>
  );
};

export default RegisterPage;
