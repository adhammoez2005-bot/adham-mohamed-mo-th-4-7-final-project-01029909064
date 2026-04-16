'use client';

import React from 'react';
import Link from 'next/link';
import { useAuthStore } from '@/store/authStore';
import { Logo } from '@/components/ui/Logo';
import { FaSearch, FaShoppingCart, FaRegHeart, FaUser, FaBars } from 'react-icons/fa';

export default function Navbar() {
  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);

  return (
    <header className="w-full relative z-50">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-100 text-gray-600 py-1.5 px-4 text-xs sm:text-sm">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2"><span className="text-primary font-bold">🚚</span> Free Shipping on Orders 500 EGP</span>
            <span className="flex items-center gap-2 hidden md:flex"><span className="text-primary font-bold">📦</span> New Arrivals Daily</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 hidden md:flex"><span className="text-gray-400">📞</span> +1 (800) 123-4567</span>
            <span className="flex items-center gap-2 hidden md:flex"><span className="text-gray-400">✉️</span> support@freshcart.com</span>
            <div className="flex items-center gap-4 md:border-l border-gray-200 md:pl-6">
              <Link href="/login" className="hover:text-primary transition flex items-center gap-1.5"><FaUser className="text-[10px]" /> Sign In</Link>
              <Link href="/register" className="hover:text-primary transition flex items-center gap-1.5"><FaUser className="text-[10px]" /> Sign Up</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="bg-white sticky top-0 z-50 shadow-sm border-b border-gray-100">
        <div className="container mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4 lg:gap-8">
          
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Logo />
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl hidden lg:block">
            <div className="relative w-full flex items-center bg-gray-50 border border-gray-200 rounded-full overflow-hidden transition focus-within:bg-white focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/20">
              <input 
                type="text" 
                placeholder="Search for products, brands and more..." 
                className="w-full px-5 py-2.5 outline-none text-sm text-gray-800 bg-transparent"
              />
              <button className="bg-primary text-white w-9 h-9 rounded-full flex items-center justify-center mr-1 hover:bg-primary-hover transition shrink-0">
                <FaSearch className="text-sm" />
              </button>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="hidden xl:flex items-center gap-6 text-sm font-semibold text-gray-700">
            <Link href="/" className="hover:text-primary transition">Home</Link>
            <Link href="/shop" className="hover:text-primary transition">Shop</Link>
            <Link href="/categories" className="hover:text-primary transition flex items-center gap-1">Categories <span className="text-[10px]">▼</span></Link>
            <Link href="/brands" className="hover:text-primary transition">Brands</Link>
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-5 lg:gap-6">
            <div className="hidden md:flex flex-row items-center gap-2 cursor-pointer hover:opacity-80 transition">
               <div className="w-9 h-9 rounded-full bg-green-50 flex items-center justify-center text-primary text-lg">
                  🎧
               </div>
               <div className="flex flex-col text-xs leading-tight">
                  <span className="text-gray-500 font-medium">Support</span>
                  <span className="font-bold text-gray-800">24/7 Help</span>
               </div>
            </div>

            <Link href="/wishlist" className="relative hover:text-primary transition text-gray-600">
              <FaRegHeart className="text-[22px]" />
              <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-bold">0</span>
            </Link>
            
            <Link href="/cart" className="relative hover:text-primary transition text-gray-600">
              <FaShoppingCart className="text-[22px]" />
              <span className="absolute -top-1.5 -right-1.5 bg-primary text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-bold">0</span>
            </Link>

            {token ? (
              <div className="relative group cursor-pointer flex items-center">
                <div className="bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-full transition flex items-center gap-2 font-semibold text-sm shadow-sm">
                  <FaUser className="text-sm" /> Profile
                </div>
                <div className="absolute right-0 top-10 mt-2 w-48 bg-white border border-gray-100 shadow-xl rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <Link href="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary rounded-t-xl">My Account</Link>
                  <Link href="/orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary">Orders</Link>
                  <button onClick={logout} className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 hover:text-red-700 rounded-b-xl">Logout</button>
                </div>
              </div>
            ) : (
              <Link href="/login" className="hidden md:flex bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-full transition items-center gap-2 font-semibold text-sm shadow-sm">
                <FaUser className="text-sm" /> Sign In
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button className="xl:hidden text-2xl text-gray-600 hover:text-primary transition">
              <FaBars />
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="lg:hidden px-4 pb-3">
           <div className="relative w-full flex items-center bg-gray-50 border border-gray-200 rounded-full overflow-hidden transition focus-within:bg-white focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/20">
             <input type="text" placeholder="Search products..." className="w-full px-5 py-2.5 outline-none text-sm text-gray-800 bg-transparent" />
             <button className="bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center mr-1 shrink-0"><FaSearch className="text-xs" /></button>
           </div>
        </div>
      </div>
    </header>
  );
}
