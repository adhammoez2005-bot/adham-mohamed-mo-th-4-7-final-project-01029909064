'use client';

import React from 'react';
import { useAuthStore } from '@/store/authStore';
import Image from 'next/image';
import { FaBoxOpen, FaHeart, FaCog, FaSignOutAlt } from 'react-icons/fa';

export default function ProfilePage() {
  const logout = useAuthStore((state) => state.logout);

  return (
    <div className="container mx-auto px-4 py-8 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8">
        
        {/* Sidebar */}
        <div className="w-full md:w-80 flex-shrink-0">
           <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-4 border-green-50 shadow-md">
                 <Image src="https://i.pravatar.cc/150?u=currentUser" alt="User" width={96} height={96} crossOrigin="anonymous"/>
              </div>
              <h2 className="text-xl font-bold text-gray-800">John Doe</h2>
              <p className="text-gray-500 text-sm mb-6">john@example.com</p>

              <div className="w-full flex justify-around mb-8 border-y border-gray-100 py-4">
                 <div className="flex flex-col">
                    <span className="text-xl font-bold text-gray-900">12</span>
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Orders</span>
                 </div>
                 <div className="w-px bg-gray-100"></div>
                 <div className="flex flex-col">
                    <span className="text-xl font-bold text-gray-900">5</span>
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Posts</span>
                 </div>
              </div>

              <div className="w-full flex flex-col gap-2">
                 <button className="flex items-center gap-3 px-4 py-3 bg-green-50 text-primary font-semibold rounded-xl transition">
                   <FaBoxOpen /> My Orders
                 </button>
                 <button className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 text-gray-700 font-semibold rounded-xl transition">
                   <FaHeart /> Wishlist
                 </button>
                 <button className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 text-gray-700 font-semibold rounded-xl transition">
                   <FaCog /> Settings
                 </button>
                 <button onClick={logout} className="flex items-center gap-3 px-4 py-3 hover:bg-red-50 text-red-500 font-semibold rounded-xl transition mt-4 border border-transparent hover:border-red-100">
                   <FaSignOutAlt /> Log Out
                 </button>
              </div>
           </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col gap-8">
           <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                 <h2 className="text-xl font-bold text-gray-800">Recent Orders</h2>
                 <button className="text-sm font-semibold text-primary hover:underline">View All</button>
              </div>
              
              <div className="space-y-4">
                 {/* Order Item */}
                 <div className="border border-gray-100 rounded-2xl p-6 flex flex-col sm:flex-row justify-between gap-4 hover:border-primary/30 hover:shadow-sm transition">
                    <div>
                       <div className="flex items-center gap-3 mb-2">
                          <span className="bg-blue-100 text-blue-700 px-3 py-1 text-xs font-bold rounded-md">Delivered</span>
                          <span className="text-sm text-gray-500 font-medium">Order #ORD-89241</span>
                       </div>
                       <p className="text-gray-800 font-semibold mb-1">3 Items • EGP 1,250</p>
                       <p className="text-xs text-gray-500">Placed on Oct 24, 2026</p>
                    </div>
                    <div className="flex items-center gap-2 self-start sm:self-center">
                       <button className="px-4 py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 font-semibold text-sm rounded-lg transition">Details</button>
                       <button className="px-4 py-2 bg-primary hover:bg-primary-hover text-white font-semibold text-sm rounded-lg shadow-sm transition">Reorder</button>
                    </div>
                 </div>

                 <div className="border border-gray-100 rounded-2xl p-6 flex flex-col sm:flex-row justify-between gap-4 hover:border-primary/30 hover:shadow-sm transition">
                    <div>
                       <div className="flex items-center gap-3 mb-2">
                          <span className="bg-orange-100 text-orange-700 px-3 py-1 text-xs font-bold rounded-md">Processing</span>
                          <span className="text-sm text-gray-500 font-medium">Order #ORD-89299</span>
                       </div>
                       <p className="text-gray-800 font-semibold mb-1">1 Item • EGP 450</p>
                       <p className="text-xs text-gray-500">Placed on Nov 2, 2026</p>
                    </div>
                    <div className="flex items-center gap-2 self-start sm:self-center">
                       <button className="px-4 py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 font-semibold text-sm rounded-lg transition">Details</button>
                    </div>
                 </div>
              </div>
           </div>

           <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                 <h2 className="text-xl font-bold text-gray-800">My Social Activity</h2>
              </div>
              <div className="flex flex-col items-center justify-center p-8 text-center bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="text-4xl mb-4 text-gray-300">💬</div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">You haven't posted yet!</h3>
                  <p className="text-gray-500 text-sm mb-4">Share your recent purchases with the FreshCart community to earn points.</p>
                  <button className="px-6 py-2 bg-white border border-gray-200 hover:border-primary hover:text-primary font-semibold text-gray-700 rounded-xl shadow-sm transition">
                    Go to Feed
                  </button>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
}
