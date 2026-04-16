'use client';

import React, { useState } from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { Input } from '@/components/ui/Input';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/axios';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { FaUser, FaEnvelope, FaPhone, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';

const RegisterSchema = Yup.object().shape({
  name: Yup.string().min(3, 'Name must be at least 3 characters').max(30, 'Name must be at most 30 characters').required('Required'),
  email: Yup.string().email('Invalid email').required('Required'),
  phone: Yup.string().matches(/^01[0125][0-9]{8}$/, 'Must be a valid Egyptian phone number').required('Required'),
  password: Yup.string().min(6, 'Password must be at least 6 characters').required('Required'),
  rePassword: Yup.string().oneOf([Yup.ref('password')], 'Passwords must match').required('Required'),
});

const getStrength = (pass: string) => {
  let score = 0;
  if (!pass) return score;
  if (pass.length > 5) score += 1;
  if (pass.length > 7) score += 1;
  if (/[A-Z]/.test(pass)) score += 1;
  if (/[0-9]/.test(pass)) score += 1;
  if (/[^A-Za-z0-9]/.test(pass)) score += 1;
  return Math.min(Math.floor((score / 5) * 4), 4) || (score > 0 ? 1 : 0);
};

export default function RegisterPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Create Your Account</h2>
        <p className="text-gray-500 text-sm">Join FreshCart and start shopping today!</p>
      </div>

      {/* Social Logins */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <button type="button" className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 active:scale-[0.98] transition-all">
          <svg className="w-5 h-5" viewBox="0 0 24 24">
             <path fill="#EA4335" d="M5.26620003,9.7645342 L6.19690196,13.2385157 L9.69584347,13.3082531 C10.4284524,11.3941434 11.9774656,9.81423405 13.9113645,8.96646547 C15.8452634,8.11869688 17.9942761,8.07431284 19.9234856,8.84501659 L20.4079813,8.74902127 L20.9708688,5.55397446 L20.6517179,5.22687116 C18.7061736,3.48624198 16.2081524,2.50284411 13.5658604,2.50284411 C8.6811776,2.50284411 4.41738779,5.65997275 2.62886001,9.92200381 L5.26620003,9.7645342 Z"/>
             <path fill="#34A853" d="M21.2825595,11.1643906 C21.4398696,12.0298897 21.5034637,12.9238814 21.4682054,13.8184587 L21.4682054,13.8184587 C21.3653139,16.4800762 20.3015482,18.9959688 18.5085376,20.9575975 C18.5085376,20.9575975 L15.2514101,20.6778906 L14.7397003,17.7554924 C14.7397003,17.7554924 C15.9392233,16.591398 16.6346741,14.9926442 16.6346741,13.3134372 C16.6346741,12.9697157 16.5959955,12.6279446 16.51928,12.2908226 L21.2825595,11.1643906 Z"/>
             <path fill="#4A90E2" d="M21.1449339,11.3965902 C21.2952864,12.2198083 21.3619522,13.0649756 21.3418503,13.9080788 L11.0827179,13.9080788 L11.0827179,9.45862211 L20.3547432,9.45862211 C20.6978644,10.0684784 20.9634907,10.7135898 21.1449339,11.3965902 Z"/>
             <path fill="#FBBC05" d="M14.7397003,17.7554924 L18.5085376,20.9575975 C16.3533816,22.8631169 13.5658604,23.8587126 10.7101741,23.8587126 C5.56846101,23.8587126 1.15570857,20.3506161 0.0150993931,15.4262102 L2.7758368,12.9559868 L5.4338951,13.250462 C6.32620719,16.6212586 9.38075304,19.0068307 12.9312543,19.0068307 C13.5614946,19.0068307 14.1802958,18.8993217 14.7645853,18.6874403 L14.7397003,17.7554924 Z"/>
          </svg>
          Google
        </button>
        <button type="button" className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 active:scale-[0.98] transition-all">
          <svg className="w-5 h-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
             <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
          Facebook
        </button>
      </div>

      <div className="relative flex items-center justify-center mb-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-200"></div>
        </div>
        <div className="relative bg-white px-4 text-xs font-bold text-gray-400 uppercase tracking-widest">
          Or Register With Email
        </div>
      </div>

      <Formik
        initialValues={{ name: '', email: '', phone: '', password: '', rePassword: '' }}
        validationSchema={RegisterSchema}
        onSubmit={async (values) => {
          setIsLoading(true);
          try {
            const { data } = await api.post('/auth/signup', values);
            if (data.message === 'success') {
              toast.success('Account created successfully! Please log in.');
              router.push('/login');
            }
          } catch (error: any) {
            toast.error(error.response?.data?.message || 'Registration failed');
          } finally {
            setIsLoading(false);
          }
        }}
      >
        {({ values }) => {
           const strength = getStrength(values.password);
           return (
          <Form className="flex flex-col gap-2">
            <Input name="name" type="text" label="Full Name" placeholder="John Doe" icon={<FaUser />} />
            <Input name="email" type="email" label="Email Address" placeholder="john@example.com" icon={<FaEnvelope />} />
            <Input name="phone" type="tel" label="Phone Number" placeholder="010XXXXXXXX" icon={<FaPhone />} />
            
            <div className="mb-2">
              <Input 
                 name="password" 
                 type={showPassword ? "text" : "password"} 
                 label="Password" 
                 placeholder="••••••••" 
                 icon={<FaLock />} 
                 rightIcon={showPassword ? <FaEyeSlash /> : <FaEye />}
                 onRightIconClick={() => setShowPassword(!showPassword)}
              />
              
              {/* Strength Indicator */}
              {values.password.length > 0 && (
                <div className="px-1 mt-1">
                  <div className="flex gap-1 h-1.5 w-full rounded-full overflow-hidden bg-gray-100">
                     <div className={`h-full ${strength >= 1 ? 'bg-red-400' : 'bg-transparent'} transition-all w-1/4`}></div>
                     <div className={`h-full ${strength >= 2 ? 'bg-yellow-400' : 'bg-transparent'} transition-all w-1/4`}></div>
                     <div className={`h-full ${strength >= 3 ? 'bg-green-400' : 'bg-transparent'} transition-all w-1/4`}></div>
                     <div className={`h-full ${strength >= 4 ? 'bg-[#22c55e]' : 'bg-transparent'} transition-all w-1/4`}></div>
                  </div>
                  <div className="text-[10px] uppercase font-bold tracking-wider mt-1 text-right text-gray-400">
                    {strength === 1 && <span className="text-red-500">Weak</span>}
                    {strength === 2 && <span className="text-yellow-500">Fair</span>}
                    {strength === 3 && <span className="text-green-500">Good</span>}
                    {strength >= 4 && <span className="text-[#22c55e]">Strong</span>}
                  </div>
                </div>
              )}
            </div>

            <Input 
               name="rePassword" 
               type={showRePassword ? "text" : "password"} 
               label="Confirm Password" 
               placeholder="••••••••" 
               icon={<FaLock />} 
               rightIcon={showRePassword ? <FaEyeSlash /> : <FaEye />}
               onRightIconClick={() => setShowRePassword(!showRePassword)}
            />

            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-4 py-3.5 px-4 bg-[#22c55e] text-white rounded-xl font-bold shadow-lg shadow-green-500/30 hover:shadow-green-500/50 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Creating account...' : 'Create Account'}
            </button>

            <div className="flex flex-col items-center gap-4 mt-2">
              <p className="text-center text-sm font-medium text-gray-600">
                Already have an account?{' '}
                <Link href="/login" className="font-bold text-[#22c55e] hover:text-green-600 transition-colors">
                  Sign In
                </Link>
              </p>
            </div>
          </Form>
        )}}
      </Formik>
    </motion.div>
  );
}
