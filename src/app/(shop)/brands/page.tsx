'use client';

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { getBrands } from '@/services/productService';
import Image from 'next/image';
import Link from 'next/link';
import { FaBookmark } from 'react-icons/fa';

export default function BrandsPage() {
  const { data: brands, isLoading } = useQuery({
    queryKey: ['brands'],
    queryFn: getBrands,
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-20 flex justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex items-center gap-3 mb-10">
        <FaBookmark className="text-3xl text-primary" />
        <h1 className="text-3xl font-bold text-gray-800">Our Brands</h1>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
        {brands?.map((brand: any) => (
          <Link 
            key={brand._id} 
            href={`/shop?brand=${brand._id}`}
            className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col items-center p-6"
          >
            <div className="relative w-full h-24 mb-4">
              <Image 
                src={brand.image} 
                alt={brand.name} 
                fill 
                className="object-contain mix-blend-multiply group-hover:scale-105 transition duration-500"
                crossOrigin="anonymous"
              />
            </div>
            <h3 className="font-semibold text-gray-600 text-center group-hover:text-primary transition">{brand.name}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}
