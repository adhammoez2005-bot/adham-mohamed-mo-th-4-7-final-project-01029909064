import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Image from 'next/image';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen bg-[#f3f4f6]">
      {/* Top Navbar */}
      <Navbar />

      <main className="flex-1 flex px-4 lg:px-8 py-10 justify-center items-center">
        <div className="w-full max-w-[1100px] grid lg:grid-cols-2 gap-8 items-center bg-transparent">
          
          {/* Left Side: Marketing Illustration */}
          <div className="hidden lg:flex flex-col bg-[#f0f2f5] rounded-3xl p-10 text-center justify-between h-full min-h-[550px]">
            <div className="flex flex-col items-center justify-center flex-1">
              <div className="relative w-full max-w-[320px] aspect-[4/3] mx-auto mb-8">
                 {/* Provide fallback to reliable URL if generic image does not exist */}
                 <img 
                    src="https://freshcart-route.vercel.app/assets/images/grocery/hero-img.png" 
                    alt="Fresh Groceries" 
                    className="object-contain w-full h-full drop-shadow-xl"
                 />
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                FreshCart - Your One-Stop Shop for Fresh Products
              </h2>
              <p className="text-gray-500 mb-8 max-w-sm mx-auto">
                Join thousands of happy customers who trust FreshCart for their daily grocery needs
              </p>
            </div>

            <div className="flex gap-6 text-sm font-semibold text-gray-600 justify-center border-t border-gray-200/60 pt-6">
              <span className="flex items-center gap-2"><span className="text-primary text-base">🚚</span> Free Delivery</span>
              <span className="flex items-center gap-2"><span className="text-primary text-base">🛡️</span> Secure Payment</span>
              <span className="flex items-center gap-2"><span className="text-primary text-base">🕒</span> 24/7 Support</span>
            </div>
          </div>

          {/* Right Side: Form Content (children) */}
          <div className="flex justify-center w-full">
             <div className="w-full max-w-[480px] bg-white rounded-[1.5rem] shadow-xl shadow-gray-200/50 p-8 sm:p-10 border border-gray-100">
               {children}
             </div>
          </div>

        </div>
      </main>
    </div>
  );
}
