'use client';

import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getProducts } from '@/services/productService';
import Image from 'next/image';
import Link from 'next/link';
import { FaHeart, FaComment, FaShare, FaTag, FaImage } from 'react-icons/fa';

export default function SocialFeed() {
  const { data: products } = useQuery({ queryKey: ['products'], queryFn: () => getProducts(20) });

  const dummyPosts = [
    { 
      id: 1, 
      user: 'Ahmed Ali', 
      handle: '@ahmed_fresh',
      avatar: 'https://i.pravatar.cc/150?u=1', 
      text: 'Just got my fresh groceries from FreshCart! Quality is amazing 😍 highly recommend their services to everyone.', 
      postImg: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1974',
      productIndex: 0, 
      likes: 45, 
      comments: 12 
    },
    { 
      id: 2, 
      user: 'Sara Hassan', 
      handle: '@sara_h',
      avatar: 'https://i.pravatar.cc/150?u=2', 
      text: 'Finally upgraded my setup! Loving this new tech gear. FreshCart delivery was super fast today! ⚡', 
      productIndex: 1, 
      likes: 120, 
      comments: 5 
    },
    { 
      id: 3, 
      user: 'Omar Gamal', 
      handle: '@omar_g',
      avatar: 'https://i.pravatar.cc/150?u=3', 
      text: 'My skin has never felt better! I tagged the exact product below. 👇', 
      productIndex: 2, 
      likes: 89, 
      comments: 20 
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8 flex justify-center bg-gray-50 min-h-screen">
      <div className="w-full max-w-2xl flex flex-col gap-6">
        
        {/* Header */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
           <h1 className="text-2xl font-bold text-gray-800">Community Feed</h1>
           <span className="bg-blue-100 text-blue-600 px-3 py-1 text-sm font-semibold rounded-full border border-blue-200">New Beta Feature!</span>
        </div>

        {/* Create Post */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
           <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 bg-gray-200">
                 <Image src="https://i.pravatar.cc/150?u=currentUser" alt="User" width={48} height={48} crossOrigin="anonymous"/>
              </div>
              <div className="flex-1">
                 <textarea 
                   placeholder="Share your latest purchase or thoughts..." 
                   className="w-full bg-gray-50 border border-gray-200 p-4 rounded-xl outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition resize-none min-h-[100px]"
                 ></textarea>
                 
                 <div className="flex items-center justify-between mt-4">
                    <div className="flex gap-2">
                       <button className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-primary transition bg-gray-50 px-3 py-2 rounded-lg hover:bg-green-50">
                         <FaImage className="text-gray-400" /> Photo
                       </button>
                       <button className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-primary transition bg-gray-50 px-3 py-2 rounded-lg hover:bg-green-50">
                         <FaTag className="text-gray-400" /> Tag Product
                       </button>
                    </div>
                    <button className="bg-primary hover:bg-primary-hover text-white px-6 py-2 rounded-xl font-semibold shadow-md transition">
                      Post
                    </button>
                 </div>
              </div>
           </div>
        </div>

        {/* Feed Posts */}
        {dummyPosts.map((post) => {
          const product = products && products[post.productIndex];
          return (
            <div key={post.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-4">
               {/* User Header */}
               <div className="flex items-center gap-3">
                  <Image src={post.avatar} alt={post.user} width={48} height={48} className="rounded-full" crossOrigin="anonymous" />
                  <div>
                     <h3 className="font-bold text-gray-900 leading-tight">{post.user}</h3>
                     <span className="text-xs text-gray-500 font-medium">{post.handle} • 2h ago</span>
                  </div>
               </div>

               {/* Post Content */}
               <p className="text-gray-800 leading-relaxed text-[15px]">{post.text}</p>
               
               {/* Post Image (Optional) */}
               {post.postImg && (
                 <div className="w-full h-64 relative rounded-xl overflow-hidden mt-2">
                    <Image src={post.postImg} alt="Post image" fill className="object-cover" crossOrigin="anonymous"/>
                 </div>
               )}

               {/* Tagged Product */}
               {product && (
                 <div className="mt-2 bg-gray-50 border border-gray-200 rounded-xl p-3 flex gap-4 items-center group cursor-pointer hover:border-primary transition">
                    <div className="relative w-16 h-16 bg-white rounded-lg border border-gray-100 overflow-hidden flex-shrink-0">
                       <Image src={product.imageCover} alt={product.title} fill className="object-contain mix-blend-multiply p-1" crossOrigin="anonymous"/>
                    </div>
                    <div className="flex flex-col flex-1">
                       <span className="text-xs text-primary font-bold mb-0.5">Tagged Product</span>
                       <h4 className="text-sm font-semibold text-gray-800 line-clamp-1 group-hover:text-primary transition">{product.title}</h4>
                       <span className="text-sm font-bold text-gray-900 mt-1">EGP {product.price}</span>
                    </div>
                    <Link href={`/product/${product._id}`} className="bg-white border border-gray-200 hover:border-primary text-gray-700 hover:text-primary px-4 py-2 rounded-lg text-sm font-semibold transition shadow-sm">
                      View
                    </Link>
                 </div>
               )}

               {/* Actions */}
               <div className="border-t border-gray-100 pt-4 mt-2 flex items-center justify-between text-gray-500">
                  <button className="flex items-center gap-2 hover:text-red-500 transition group">
                     <div className="p-2 rounded-full group-hover:bg-red-50 transition"><FaHeart /></div>
                     <span className="text-sm font-medium">{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 hover:text-blue-500 transition group">
                     <div className="p-2 rounded-full group-hover:bg-blue-50 transition"><FaComment /></div>
                     <span className="text-sm font-medium">{post.comments}</span>
                  </button>
                  <button className="flex items-center gap-2 hover:text-green-600 transition group">
                     <div className="p-2 rounded-full group-hover:bg-green-50 transition"><FaShare /></div>
                  </button>
               </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
