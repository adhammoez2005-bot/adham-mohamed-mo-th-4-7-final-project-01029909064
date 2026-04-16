'use client';

import React, { useState } from 'react';
import { Logo } from '@/components/ui/Logo';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { Input } from '@/components/ui/Input';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/axios';
import { useAuthStore } from '@/store/authStore';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { FaGoogle, FaFacebookF, FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';

const LoginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string().required('Password is required'),
});

export default function LoginPage() {
  const router = useRouter();
  const setToken = useAuthStore((state) => state.setToken);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Welcome Back!</h2>
        <p className="text-gray-500 text-sm">Sign in to continue your fresh shopping experience</p>
      </div>

      {/* Social Logins */}
      {/* Social Logins */}
      <div className="flex flex-col gap-3 mb-6">
        <button type="button" className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 active:scale-[0.98] transition-all">
          <svg className="w-5 h-5" viewBox="0 0 24 24">
             <path fill="#EA4335" d="M5.26620003,9.7645342 L6.19690196,13.2385157 L9.69584347,13.3082531 C10.4284524,11.3941434 11.9774656,9.81423405 13.9113645,8.96646547 C15.8452634,8.11869688 17.9942761,8.07431284 19.9234856,8.84501659 L20.4079813,8.74902127 L20.9708688,5.55397446 L20.6517179,5.22687116 C18.7061736,3.48624198 16.2081524,2.50284411 13.5658604,2.50284411 C8.6811776,2.50284411 4.41738779,5.65997275 2.62886001,9.92200381 L5.26620003,9.7645342 Z"/>
             <path fill="#34A853" d="M21.2825595,11.1643906 C21.4398696,12.0298897 21.5034637,12.9238814 21.4682054,13.8184587 L21.4682054,13.8184587 C21.3653139,16.4800762 20.3015482,18.9959688 18.5085376,20.9575975 C18.5085376,20.9575975 L15.2514101,20.6778906 L14.7397003,17.7554924 C14.7397003,17.7554924 C15.9392233,16.591398 16.6346741,14.9926442 16.6346741,13.3134372 C16.6346741,12.9697157 16.5959955,12.6279446 16.51928,12.2908226 L21.2825595,11.1643906 Z"/>
             <path fill="#4A90E2" d="M21.1449339,11.3965902 C21.2952864,12.2198083 21.3619522,13.0649756 21.3418503,13.9080788 L11.0827179,13.9080788 L11.0827179,9.45862211 L20.3547432,9.45862211 C20.6978644,10.0684784 20.9634907,10.7135898 21.1449339,11.3965902 Z"/>
             <path fill="#FBBC05" d="M14.7397003,17.7554924 L18.5085376,20.9575975 C16.3533816,22.8631169 13.5658604,23.8587126 10.7101741,23.8587126 C5.56846101,23.8587126 1.15570857,20.3506161 0.0150993931,15.4262102 L2.7758368,12.9559868 L5.4338951,13.250462 C6.32620719,16.6212586 9.38075304,19.0068307 12.9312543,19.0068307 C13.5614946,19.0068307 14.1802958,18.8993217 14.7645853,18.6874403 L14.7397003,17.7554924 Z"/>
          </svg>
          Continue with Google
        </button>
        <button type="button" className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 active:scale-[0.98] transition-all">
          <svg className="w-5 h-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
             <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
          Continue with Facebook
        </button>
      </div>

      <div className="relative flex items-center justify-center mb-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-200"></div>
        </div>
        <div className="relative bg-white px-4 text-xs font-bold text-gray-400 uppercase tracking-widest">
          Or Continue With Email
        </div>
      </div>

      <Formik
        initialValues={{ email: '', password: '' }}
        validationSchema={LoginSchema}
        onSubmit={async (values) => {
          setIsLoading(true);
          try {
            const { data } = await api.post('/auth/signin', values);
            if (data.message === 'success') {
              setToken(data.token);
              toast.success('Logged in successfully!');
              router.push('/');
            }
          } catch (error: any) {
             toast.error(error.response?.data?.message || 'Login failed. Please check your credentials.');
          } finally {
            setIsLoading(false);
          }
        }}
      >
        {({ values }) => (
          <Form className="flex flex-col gap-2">
            <Input 
              name="email" 
              type="email" 
              label="Email Address" 
              placeholder="Enter your email" 
              icon={<FaEnvelope />} 
            />
            
            <div className="relative">
              <div className="flex justify-between items-center mb-2 absolute right-0 -top-8 w-full z-10 pointer-events-none">
                 <div /> {/* Placeholder to push the link to the right */}
                 <Link href="/forgot-password" className="text-xs font-bold text-primary hover:text-primary-hover transition-colors pointer-events-auto">
                    Forgot Password?
                 </Link>
              </div>
              <Input 
                name="password" 
                type={showPassword ? "text" : "password"} 
                label="Password" 
                placeholder="Enter your password" 
                icon={<FaLock />} 
                rightIcon={showPassword ? <FaEyeSlash /> : <FaEye />}
                onRightIconClick={() => setShowPassword(!showPassword)}
              />
            </div>

            <div className="flex items-center mt-1">
              <input
                id="remember_me"
                name="remember_me"
                type="checkbox"
                className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded cursor-pointer"
              />
              <label htmlFor="remember_me" className="ml-2 block text-sm text-gray-600 cursor-pointer select-none">
                Keep me signed in
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 px-4 bg-[#22c55e] text-white rounded-xl font-bold shadow-lg shadow-green-500/30 hover:shadow-green-500/50 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>

            <div className="flex flex-col items-center gap-4 mt-2">
              <p className="text-center text-sm font-medium text-gray-600">
                New to FreshCart?{' '}
                <Link href="/register" className="font-bold text-[#22c55e] hover:text-green-600 transition-colors">
                  Create an account
                </Link>
              </p>

              {/* Trust badges footer */}
              <div className="flex items-center gap-4 text-[11px] font-semibold text-gray-400 mt-4 tracking-wide uppercase">
                <span className="flex items-center gap-1">
                  <span className="text-sm">🔒</span> SSL Secured
                </span>
                <span className="flex items-center gap-1">
                  <span className="text-sm">👥</span> 50K+ Users
                </span>
                <span className="flex items-center gap-1">
                  <span className="text-sm border border-gray-400 text-gray-400 rounded-full w-4 h-4 flex items-center justify-center">★</span> 4.9 Rating
                </span>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </motion.div>
  );
}
