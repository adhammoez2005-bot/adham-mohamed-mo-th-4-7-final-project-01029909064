'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaStar, FaRegHeart, FaPlus, FaEye, FaSyncAlt } from 'react-icons/fa';

interface Product {
  _id: string;
  title: string;
  price: number;
  imageCover: string;
  category: { name: string };
  ratingsAverage: number;
  priceAfterDiscount?: number;
}

export default function ProductCard({ item }: { item: Product }) {
  const discount = item.priceAfterDiscount 
    ? Math.round(((item.price - item.priceAfterDiscount) / item.price) * 100) 
    : 0;

  // Calculate random count for the demo since it's missing in basic API
  const reviewCount = Math.floor(Math.random() * 50) + 1;

  return (
    <div className="group bg-white border border-gray-100 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 relative flex flex-col h-full">
      
      {/* Badges */}
      {discount > 0 && (
        <span className="absolute top-0 left-0 bg-red-500 text-white text-[11px] font-bold px-2 py-1 z-10 rounded-br-lg">
          -{discount}%
        </span>
      )}

      {/* Action Icons (Always visible on desktop, just subtle) */}
      <div className="absolute top-2 right-2 z-10 flex flex-col gap-3">
        <button className="text-gray-500 hover:text-primary transition flex items-center justify-center bg-transparent">
          <FaRegHeart size={15} />
        </button>
        <button className="text-gray-500 hover:text-primary transition flex items-center justify-center bg-transparent">
          <FaSyncAlt size={14} />
        </button>
        <button className="text-gray-500 hover:text-primary transition flex items-center justify-center bg-transparent">
          <FaEye size={15} />
        </button>
      </div>

      {/* Image */}
      <Link href={`/product/${item._id}`} className="relative h-[220px] w-full block overflow-hidden bg-white p-6">
        <Image 
          src={item.imageCover} 
          alt={item.title} 
          fill 
          className="object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500" 
          crossOrigin="anonymous" 
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </Link>

      {/* Content */}
      <div className="p-4 pt-2 flex flex-col flex-1">
        <p className="text-[11px] text-gray-400 mb-1 font-medium tracking-wide">{item.category?.name || 'Category'}</p>
        
        <Link href={`/product/${item._id}`}>
          <h3 className="font-medium text-gray-800 line-clamp-2 hover:text-primary transition-colors text-[14px] leading-tight mb-2 min-h-[40px]">
            {item.title}
          </h3>
        </Link>
        
        {/* Rating */}
        <div className="flex items-center gap-1 mb-4">
          <div className="flex gap-0.5">
             {[1, 2, 3, 4, 5].map((star) => (
                <FaStar 
                   key={star} 
                   className={star <= Math.round(item.ratingsAverage) ? "text-yellow-400" : "text-gray-200"} 
                   size={12} 
                />
             ))}
          </div>
          <span className="text-[12px] text-gray-500 font-medium ml-1">
             {item.ratingsAverage} <span className="text-gray-400">({reviewCount})</span>
          </span>
        </div>

        {/* Pricing & Add to Cart */}
        <div className="mt-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-[15px] font-bold text-primary">
               {item.priceAfterDiscount ? item.priceAfterDiscount : item.price} EGP
            </span>
            {item.priceAfterDiscount && (
              <span className="text-[12px] text-gray-400 line-through font-medium">{item.price} EGP</span>
            )}
          </div>
          <button className="w-8 h-8 bg-primary text-white hover:bg-primary-hover rounded-full flex items-center justify-center transition-colors shadow-sm shrink-0">
            <FaPlus size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}
