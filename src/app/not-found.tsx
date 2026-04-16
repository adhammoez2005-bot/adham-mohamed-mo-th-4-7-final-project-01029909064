'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FaShoppingCart, FaHome, FaArrowLeft } from 'react-icons/fa';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="flex flex-col min-h-screen bg-[#f8fdf9]">
      <Navbar />
      <div className="flex-1 flex flex-col items-center justify-center p-4 relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-20 left-10 md:left-40 text-green-200 text-4xl md:text-5xl rotate-12 opacity-40">🍏</div>
        <div className="absolute bottom-40 left-10 md:left-40 text-green-200 text-3xl md:text-4xl -rotate-12 opacity-40">🍋</div>
        <div className="absolute top-40 right-10 md:right-40 text-green-200 text-4xl md:text-5xl rotate-45 opacity-40">🥕</div>
        <div className="absolute bottom-20 right-20 md:right-40 text-green-200 text-3xl md:text-4xl -rotate-45 opacity-40">🌿</div>

        {/* Main Content */}
        <div className="z-10 flex flex-col items-center text-center max-w-lg w-full">
        {/* Cart Icon Box */}
        <div className="relative mb-2 w-32 h-24 bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex items-center justify-center border border-gray-50">
          <FaShoppingCart className="text-primary text-5xl opacity-80" />
          
          {/* 404 Badge */}
          <div className="absolute -top-3 -right-3 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-black text-sm shadow-xl border-[3px] border-[#f8fdf9]">
            404
          </div>
        </div>

        {/* Smile curve decoration */}
        <div className="flex items-center gap-2 mb-8 mt-2 text-primary">
          <div className="w-1.5 h-1.5 rounded-full bg-primary/60"></div>
          <svg width="24" height="12" viewBox="0 0 24 12" fill="none" className="text-primary/60 stroke-current">
            <path d="M2 2C2 2 7.5 10 12 10C16.5 10 22 2 22 2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
          <div className="w-1.5 h-1.5 rounded-full bg-primary/60"></div>
        </div>

        {/* Text content */}
        <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">Oops! Nothing Here</h1>
        <p className="text-gray-500 mb-8 leading-relaxed font-medium">
          Looks like this page went out of stock! Don't worry, there's plenty more fresh content to explore.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center mb-12">
          <Link href="/" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-xl font-bold transition shadow-sm">
            <FaHome className="text-lg" /> Go to Homepage
          </Link>
          <button onClick={() => router.back()} className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 px-6 py-3 rounded-xl font-bold transition shadow-sm">
            <FaArrowLeft className="text-sm" /> Go Back
          </button>
        </div>

        {/* Popular Destinations */}
        <div className="w-full bg-white p-6 rounded-3xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-100">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Popular Destinations</p>
          <div className="flex flex-wrap justify-center gap-2">
            <Link href="/shop" className="bg-[#eefcf2] text-primary hover:bg-green-100 font-bold px-4 py-2 rounded-lg text-xs transition">All Products</Link>
            <Link href="/categories" className="bg-gray-50 text-gray-600 hover:bg-gray-100 font-bold px-4 py-2 rounded-lg text-xs transition">Categories</Link>
            <Link href="/deals" className="bg-gray-50 text-gray-600 hover:bg-gray-100 font-bold px-4 py-2 rounded-lg text-xs transition">Today's Deals</Link>
            <Link href="/support" className="bg-gray-50 text-gray-600 hover:bg-gray-100 font-bold px-4 py-2 rounded-lg text-xs transition">Contact Us</Link>
          </div>
        </div>
        </div>
      </div>
      
      {/* Feature Bar */}
      <section className="w-full bg-[#f8fdf9] border-t border-gray-100 py-12 z-10 relative">
         <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 rounded-full bg-[#eefcf2] flex items-center justify-center text-primary text-xl shrink-0">🚚</div>
               <div><h4 className="font-bold text-gray-800 text-sm">Free Shipping</h4><p className="text-xs text-gray-500 mt-1">On orders over 500 EGP</p></div>
            </div>
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 rounded-full bg-[#eefcf2] flex items-center justify-center text-primary text-xl shrink-0">🔄</div>
               <div><h4 className="font-bold text-gray-800 text-sm">Easy Returns</h4><p className="text-xs text-gray-500 mt-1">14-day return policy</p></div>
            </div>
             <div className="flex items-center gap-4">
               <div className="w-12 h-12 rounded-full bg-[#eefcf2] flex items-center justify-center text-primary text-xl shrink-0">🛡️</div>
               <div><h4 className="font-bold text-gray-800 text-sm">Secure Payment</h4><p className="text-xs text-gray-500 mt-1">100% secure checkout</p></div>
            </div>
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 rounded-full bg-[#eefcf2] flex items-center justify-center text-primary text-xl shrink-0">🎧</div>
               <div><h4 className="font-bold text-gray-800 text-sm">24/7 Support</h4><p className="text-xs text-gray-500 mt-1">Contact us anytime</p></div>
            </div>
         </div>
      </section>

      <Footer />
    </div>
  );
}
