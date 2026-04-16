'use client';

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { getCategories } from '@/services/productService';
import Image from 'next/image';
import Link from 'next/link';
import { FaTag } from 'react-icons/fa';

export default function CategoriesPage() {
  const { data: categories, isLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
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
        <FaTag className="text-3xl text-primary" />
        <h1 className="text-3xl font-bold text-gray-800">Shop by Categories</h1>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {categories?.map((category: any) => (
          <Link 
            key={category._id} 
            href={`/shop?category=${category._id}`}
            className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col items-center p-6"
          >
            <div className="relative w-32 h-32 mb-4 bg-gray-50 rounded-full overflow-hidden border-4 border-gray-50 group-hover:border-primary/20 transition-colors">
              <Image 
                src={category.image} 
                alt={category.name} 
                fill 
                className="object-cover group-hover:scale-110 transition duration-500"
                crossOrigin="anonymous"
              />
            </div>
            <h3 className="font-bold text-gray-800 text-center group-hover:text-primary transition">{category.name}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}
