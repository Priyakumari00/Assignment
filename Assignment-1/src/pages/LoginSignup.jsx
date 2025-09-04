import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

export default function LoginSignup() {
  const [isSignup, setIsSignup] = useState(false);
  const { login, signup, loading } = useAuth();
  const nav = useNavigate();

  const schema = yup.object({
    name: yup.string().when('isSignup', {
      is: true,
      then: s => s.required('Name required').min(2, 'Too short'),
    }),
    email: yup.string().email('Invalid email').required('Email required'),
    password: yup.string().required('Password required').min(6, 'Min 6 chars'),
  });

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { name: '', email: '', password: '' },
  });

  const onSubmit = async (data) => {
    if (isSignup) {
      const res = await signup({ name: data.name, email: data.email, password: data.password });
      if (res.success) nav('/');
    } else {
      const res = await login({ email: data.email, password: data.password });
      if (res.success) nav('/');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-indigo-100">
      <div className="w-full max-w-md p-8 bg-white rounded-3xl shadow-xl border border-gray-200">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">{isSignup ? 'Create Account' : 'Welcome Back'}</h2>
        <p className="text-sm text-gray-500 mb-6">
          {isSignup ? 'Sign up to access your dashboard' : 'Login to view your dashboard'}
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {isSignup && (
            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                {...register('name')}
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
                placeholder="John Doe"
              />
              <span className="text-red-500 text-xs mt-1">{errors.name?.message}</span>
            </div>
          )}

          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              {...register('email')}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
              placeholder="example@email.com"
            />
            <span className="text-red-500 text-xs mt-1">{errors.email?.message}</span>
          </div>

          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              {...register('password')}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
              placeholder="••••••••"
            />
            <span className="text-red-500 text-xs mt-1">{errors.password?.message}</span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-md transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Please wait...' : isSignup ? 'Sign Up' : 'Login'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-500">
          <button
            onClick={() => setIsSignup(s => !s)}
            className="text-indigo-600 font-medium hover:underline transition"
          >
            {isSignup ? 'Already have an account? Login' : "Don't have an account? Sign up"}
          </button>
        </div>

        <div className="mt-4 text-xs text-gray-400 text-center">
          Demo: login with any email; password must be 6+ chars. Profile uses jsonplaceholder user when available.
        </div>
      </div>
    </div>
  );
}
