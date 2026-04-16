'use client';

import React, { useState } from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { Input } from '@/components/ui/Input';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/axios';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const Step1Schema = Yup.object().shape({
    email: Yup.string().email('Invalid email').required('Required'),
  });

  const Step2Schema = Yup.object().shape({
    resetCode: Yup.string().required('Required'),
  });

  const Step3Schema = Yup.object().shape({
    newPassword: Yup.string().min(6, 'Password must be at least 6 characters').required('Required'),
  });

  const handleSendCode = async (values: { email: string }) => {
    setIsLoading(true);
    try {
      const { data } = await api.post('/auth/forgotPasswords', values);
      if (data.statusMsg === 'success') {
        toast.success(data.message || 'Verification code sent to your email.');
        setEmail(values.email);
        setStep(2);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyCode = async (values: { resetCode: string }) => {
    setIsLoading(true);
    try {
      const { data } = await api.post('/auth/verifyResetCode', values);
      if (data.status === 'Success') {
        toast.success('Code verified successfully!');
        setStep(3);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Invalid code');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (values: { newPassword: string }) => {
    setIsLoading(true);
    try {
      const { data } = await api.put('/auth/resetPassword', { email, newPassword: values.newPassword });
      if (data.token) {
        toast.success('Password reset successfully! Please login.');
        router.push('/login');
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Could not reset password');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="overflow-hidden relative">
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div key="step1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.3 }}>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Reset Password</h2>
            <p className="text-gray-500 text-sm mb-6">Enter your email to receive a verification code.</p>
            <Formik initialValues={{ email: '' }} validationSchema={Step1Schema} onSubmit={handleSendCode}>
              {() => (
                <Form className="flex flex-col gap-2">
                  <Input name="email" type="email" label="Email Address" placeholder="john@example.com" />
                  <button type="submit" disabled={isLoading} className="w-full py-3 px-4 mt-4 bg-primary text-white rounded-xl font-medium shadow-[0_4px_14px_0_rgba(10,173,10,0.39)] hover:shadow-[0_6px_20px_rgba(10,173,10,0.23)] hover:bg-primary-hover transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed">
                    {isLoading ? 'Sending...' : 'Send Code'}
                  </button>
                </Form>
              )}
            </Formik>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="step2" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.3 }}>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Verify Code</h2>
            <p className="text-gray-500 text-sm mb-6">Enter the code sent to {email}</p>
            <Formik initialValues={{ resetCode: '' }} validationSchema={Step2Schema} onSubmit={handleVerifyCode}>
              {() => (
                <Form className="flex flex-col gap-2">
                  <Input name="resetCode" type="text" label="Reset Code" placeholder="123456" />
                  <button type="submit" disabled={isLoading} className="w-full py-3 px-4 mt-4 bg-primary text-white rounded-xl font-medium shadow-[0_4px_14px_0_rgba(10,173,10,0.39)] hover:shadow-[0_6px_20px_rgba(10,173,10,0.23)] hover:bg-primary-hover transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed">
                    {isLoading ? 'Verifying...' : 'Verify Code'}
                  </button>
                </Form>
              )}
            </Formik>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div key="step3" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.3 }}>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">New Password</h2>
            <p className="text-gray-500 text-sm mb-6">Please choose a strong new password.</p>
            <Formik initialValues={{ newPassword: '' }} validationSchema={Step3Schema} onSubmit={handleResetPassword}>
              {() => (
                <Form className="flex flex-col gap-2">
                  <Input name="newPassword" type="password" label="New Password" placeholder="••••••••" />
                  <button type="submit" disabled={isLoading} className="w-full py-3 px-4 mt-4 bg-primary text-white rounded-xl font-medium shadow-[0_4px_14px_0_rgba(10,173,10,0.39)] hover:shadow-[0_6px_20px_rgba(10,173,10,0.23)] hover:bg-primary-hover transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed">
                    {isLoading ? 'Resetting...' : 'Update Password'}
                  </button>
                </Form>
              )}
            </Formik>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
