import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

export default function LoginSignup(){
  const [isSignup, setIsSignup] = useState(false)
  const { login, signup, loading } = useAuth()
  const nav = useNavigate()

  const schema = yup.object({
    name: yup.string().when('isSignup', {
      is: true,
      then: s => s.required('Name required').min(2, 'Too short')
    }),
    email: yup.string().email('Invalid email').required('Email required'),
    password: yup.string().required('Password required').min(6, 'Min 6 chars')
  })

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { name: '', email: '', password: '' }
  })

  const onSubmit = async (data) => {
    if (isSignup) {
      const res = await signup({ name: data.name, email: data.email })
      if (res.success) nav('/')
    } else {
      const res = await login({ email: data.email, password: data.password })
      if (res.success) nav('/')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 to-white">
      <div className="w-full max-w-md p-6 bg-white rounded-2xl shadow-lg">
        <h2 className="text-2xl font-semibold mb-2">{isSignup ? 'Create Account' : 'Welcome Back'}</h2>
        <p className="text-sm text-slate-500 mb-4">{isSignup ? 'Sign up to access the dashboard' : 'Login to view your dashboard'}</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {isSignup && (
            <div>
              <label className="text-xs">Full name</label>
              <input {...register('name')} className="w-full p-3 border rounded-lg" />
              <div className="text-red-500 text-xs">{errors.name?.message}</div>
            </div>
          )}
          <div>
            <label className="text-xs">Email</label>
            <input {...register('email')} className="w-full p-3 border rounded-lg" />
            <div className="text-red-500 text-xs">{errors.email?.message}</div>
          </div>

          <div>
            <label className="text-xs">Password</label>
            <input type="password" {...register('password')} className="w-full p-3 border rounded-lg" />
            <div className="text-red-500 text-xs">{errors.password?.message}</div>
          </div>

          <button type="submit" disabled={loading} className="w-full py-3 rounded-lg bg-indigo-600 text-white font-medium">
            {loading ? 'Please wait...' : (isSignup ? 'Sign up' : 'Login')}
          </button>
        </form>

        <div className="mt-4 text-sm text-center">
          <button onClick={() => setIsSignup(s => !s)} className="text-indigo-600 font-medium">
            {isSignup ? 'Have an account? Login' : "Don't have an account? Sign up"}
          </button>
        </div>
        <div className="mt-4 text-xs text-slate-400">Demo: login with any email; password must be 6+ chars. Profile uses jsonplaceholder user when available.</div>
      </div>
    </div>
  )
}
