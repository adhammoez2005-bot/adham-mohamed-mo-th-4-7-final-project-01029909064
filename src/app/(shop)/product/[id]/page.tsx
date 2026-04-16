'use client';

import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getProductById } from '@/services/productService';
import { addToCart } from '@/services/cartService';
import { addToWishlist } from '@/services/wishlistService';
import Image from 'next/image';
import { FaHeart, FaShoppingCart, FaStar, FaBoxOpen } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { useParams } from 'next/navigation';

export default function ProductDetailsPage() {
  const { id } = useParams() as { id: string };
  const queryClient = useQueryClient();
  const [activeImage, setActiveImage] = useState(0);

  const { data: product, isLoading, isError } = useQuery({
    queryKey: ['product', id],
    queryFn: () => getProductById(id),
  });

  const cartMutation = useMutation({
    mutationFn: (productId: string) => addToCart(productId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      toast.success('Added to cart successfully!');
    },
    onError: () => toast.error('Failed to add to cart'),
  });

  const wishlistMutation = useMutation({
    mutationFn: (productId: string) => addToWishlist(productId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wishlist'] });
      toast.success('Added to wishlist!');
    },
    onError: () => toast.error('Failed to add to wishlist'),
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-20 flex justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary"></div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <FaBoxOpen className="text-6xl text-gray-300 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-800">Product not found</h2>
        <p className="text-gray-500 mt-2">The product you are looking for does not exist or has been removed.</p>
      </div>
    );
  }

  const images = product.images?.length > 0 ? product.images : [product.imageCover];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex flex-col md:flex-row">
          
          {/* Product Images */}
          <div className="md:w-1/2 p-8 bg-gray-50 flex flex-col items-center">
            <div className="relative w-full h-96 bg-white rounded-2xl overflow-hidden border border-gray-100 mb-6 p-4">
              <Image 
                src={images[activeImage]} 
                alt={product.title} 
                fill 
                className="object-contain mix-blend-multiply transition-all duration-300"
                crossOrigin="anonymous"
              />
            </div>
            
            <div className="flex gap-4 overflow-x-auto pb-2 w-full justify-center">
              {images.map((img: string, idx: number) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-primary shadow-md' : 'border-transparent hover:border-gray-200'}`}
                >
                   <Image src={img} alt={`Product view ${idx + 1}`} fill className="object-cover" crossOrigin="anonymous"/>
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="md:w-1/2 p-8 md:p-12 flex flex-col">
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-primary">
               <span>{product.category?.name || 'Category'}</span>
               {product.brand?.name && <span className="text-gray-300">•</span>}
               {product.brand?.name && <span className="text-gray-500">{product.brand.name}</span>}
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">{product.title}</h1>
            
            <div className="flex items-center gap-4 mb-6">
               <div className="flex items-center text-yellow-400 text-lg">
                 <FaStar />
                 <span className="text-gray-700 font-bold ml-1">{product.ratingsAverage}</span>
               </div>
               <span className="text-gray-400 text-sm">({product.ratingsQuantity} reviews)</span>
            </div>

            <p className="text-gray-600 leading-relaxed mb-8 flex-1">{product.description}</p>
            
            <div className="border-t border-gray-100 pt-6 mb-8">
               <div className="flex items-end gap-3 mb-2">
                 <span className="text-4xl font-black text-gray-900">EGP {product.price}</span>
                 {product.priceAfterDiscount && (
                   <span className="text-xl text-gray-400 line-through mb-1">EGP {product.priceAfterDiscount}</span>
                 )}
               </div>
               <p className="text-sm text-green-500 font-medium">In Stock & Ready to Ship</p>
            </div>

            <div className="flex gap-4 mt-auto">
               <button 
                 onClick={() => cartMutation.mutate(product._id)}
                 disabled={cartMutation.isPending}
                 className="flex-1 bg-primary hover:bg-primary-hover text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg shadow-primary/30 transition-all disabled:opacity-70"
               >
                 <FaShoppingCart /> Add to Cart
               </button>
               <button 
                 onClick={() => wishlistMutation.mutate(product._id)}
                 disabled={wishlistMutation.isPending}
                 className="w-16 h-16 bg-gray-100 hover:bg-red-50 text-gray-500 hover:text-red-500 rounded-xl flex items-center justify-center text-2xl transition-all border border-transparent hover:border-red-100"
               >
                 <FaHeart />
               </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
