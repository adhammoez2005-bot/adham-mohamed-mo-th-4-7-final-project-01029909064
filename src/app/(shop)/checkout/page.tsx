'use client';

import React, { useState } from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { Input } from '@/components/ui/Input';
import { useQuery, useMutation } from '@tanstack/react-query';
import { getCart } from '@/services/cartService';
import { createCashOrder, checkoutSession } from '@/services/orderService';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { FaMoneyBillWave, FaCreditCard } from 'react-icons/fa';

const ShippingSchema = Yup.object().shape({
  details: Yup.string().required('Street address is required'),
  phone: Yup.string().matches(/^01[0125][0-9]{8}$/, 'Must be a valid Egyptian phone number').required('Phone is required'),
  city: Yup.string().required('City is required'),
});

export default function CheckoutPage() {
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);

  // Fetch cart to get Cart ID and Total Price
  const { data: cartData, isLoading: cartLoading } = useQuery({
    queryKey: ['cart'],
    queryFn: getCart,
  });

  const cartId = cartData?.data?._id;
  const totalPrice = cartData?.data?.totalCartPrice;

  const handleCashOrder = async (values: any) => {
    if (!cartId) return toast.error('Cart is empty');
    setIsProcessing(true);
    try {
      const { data } = await createCashOrder(cartId, values);
      if (data.status === 'success') {
        toast.success('Order placed successfully!');
        router.push('/orders');
      }
    } catch (error: any) {
      toast.error('Failed to create cash order');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleOnlinePayment = async (values: any) => {
    if (!cartId) return toast.error('Cart is empty');
    setIsProcessing(true);
    try {
      const { data } = await checkoutSession(cartId, values);
      if (data.session?.url) {
        // Redirect to Stripe checkout
        window.location.href = data.session.url;
      }
    } catch (error: any) {
      toast.error('Failed to initiate online payment');
      setIsProcessing(false);
    }
  };

  if (cartLoading) return <div className="p-20 text-center">Loading cart details...</div>;

  return (
    <div className="container mx-auto px-4 py-12 flex flex-col md:flex-row gap-8">
      {/* Checkout Form */}
      <div className="flex-1 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Shipping Details</h2>
        
        <Formik
          initialValues={{ details: '', phone: '', city: '' }}
          validationSchema={ShippingSchema}
          onSubmit={() => {}} // custom buttons handle submit
        >
          {({ values, validateForm, setTouched }) => (
            <Form className="flex flex-col gap-4">
              <Input name="details" type="text" label="Detailed Address" placeholder="123 Main St, Apartment 4B" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <Input name="city" type="text" label="City" placeholder="Cairo" />
                 <Input name="phone" type="tel" label="Phone Number" placeholder="010XXXXXXXX" />
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Payment Method</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  <button 
                    type="button"
                    disabled={isProcessing}
                    onClick={async () => {
                       const errors = await validateForm();
                       if (Object.keys(errors).length > 0) {
                         setTouched({ details: true, phone: true, city: true });
                         return;
                       }
                       handleCashOrder(values);
                    }}
                    className="flex flex-col items-center justify-center gap-2 p-6 rounded-xl border border-gray-200 hover:border-primary hover:bg-green-50 transition min-h-32 group disabled:opacity-50"
                  >
                    <FaMoneyBillWave className="text-3xl text-gray-400 group-hover:text-primary transition" />
                    <span className="font-semibold text-gray-700 group-hover:text-primary transition">Cash on Delivery</span>
                  </button>

                  <button 
                    type="button"
                    disabled={isProcessing}
                    onClick={async () => {
                       const errors = await validateForm();
                       if (Object.keys(errors).length > 0) {
                         setTouched({ details: true, phone: true, city: true });
                         return;
                       }
                       handleOnlinePayment(values);
                    }}
                    className="flex flex-col items-center justify-center gap-2 p-6 rounded-xl border border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition min-h-32 group disabled:opacity-50"
                  >
                    <FaCreditCard className="text-3xl text-gray-400 group-hover:text-blue-500 transition" />
                    <span className="font-semibold text-gray-700 group-hover:text-blue-500 transition">Online Payment</span>
                  </button>

                </div>
              </div>
            </Form>
          )}
        </Formik>
      </div>

      {/* Summary Sidebar */}
      <div className="w-full md:w-96">
        <div className="bg-gray-50 border border-gray-200 p-6 rounded-3xl sticky top-24">
           <h3 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h3>
           <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600 font-medium">
                 <span>Items Total</span>
                 <span>EGP {totalPrice || 0}</span>
              </div>
              <div className="flex justify-between text-gray-600 font-medium">
                 <span>Shipping</span>
                 <span className="text-green-600 text-sm bg-green-100 px-2 py-0.5 rounded">FREE</span>
              </div>
              <div className="border-t border-gray-200 pt-4 flex justify-between items-center">
                 <span className="text-lg font-bold text-gray-800">Total to Pay</span>
                 <span className="text-2xl font-bold text-primary">EGP {totalPrice || 0}</span>
              </div>
           </div>
           
           <div className="bg-blue-50 text-blue-800 p-4 rounded-xl text-sm leading-relaxed border border-blue-100">
             <p><strong>Note:</strong> Safe and secure payments. 256-bit SSL encryption applied to all transactions.</p>
           </div>
        </div>
      </div>
    </div>
  );
}
