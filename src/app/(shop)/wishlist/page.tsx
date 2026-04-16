'use client';

import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getWishlist, removeFromWishlist } from '@/services/wishlistService';
import { addToCart } from '@/services/cartService';
import Image from 'next/image';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { FaTrash, FaShoppingCart, FaHeart } from 'react-icons/fa';

export default function WishlistPage() {
  const queryClient = useQueryClient();

  const { data: wishlistData, isLoading } = useQuery({
    queryKey: ['wishlist'],
    queryFn: getWishlist,
  });

  const wishlist = wishlistData?.data || [];

  const removeMutation = useMutation({
    mutationFn: (id: string) => removeFromWishlist(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wishlist'] });
      toast.success('Removed from wishlist');
    },
    onError: () => toast.error('Failed to remove item'),
  });

  const cartMutation = useMutation({
    mutationFn: (id: string) => addToCart(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      toast.success('Added to cart successfully!');
    },
    onError: () => toast.error('Failed to add to cart'),
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16 flex justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary"></div>
      </div>
    );
  }

  if (wishlist.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center text-center">
        <div className="text-6xl mb-6 text-gray-300"><FaHeart /></div>
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Your wishlist is empty</h2>
        <p className="text-gray-500 mb-8 max-w-md">Save items you love to your wishlist. Review them anytime and easily move them to your cart.</p>
        <Link href="/shop" className="bg-primary hover:bg-primary-hover text-white px-8 py-3 rounded-xl font-semibold shadow-lg transition">
          Discover Products
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">My Wishlist</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {wishlist.map((item: any) => (
          <div key={item._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-md transition">
            <div className="relative h-64 w-full bg-gray-50 p-4">
              <Image src={item.imageCover} alt={item.title} fill className="object-contain mix-blend-multiply group-hover:scale-105 transition duration-500" crossOrigin="anonymous"/>
              <button 
                onClick={() => removeMutation.mutate(item._id)}
                disabled={removeMutation.isPending}
                className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 shadow-sm transition z-10"
              >
                <FaTrash size={14} />
              </button>
            </div>
            
            <div className="p-5 flex flex-col">
              <Link href={`/product/${item._id}`} className="font-semibold text-gray-800 hover:text-primary transition line-clamp-1 mb-1">
                {item.title}
              </Link>
              <div className="flex items-center justify-between mt-4">
                <span className="font-bold text-lg text-gray-900">EGP {item.price}</span>
                <button 
                  onClick={() => cartMutation.mutate(item._id)}
                  disabled={cartMutation.isPending}
                  className="bg-primary/10 hover:bg-primary text-primary hover:text-white p-3 rounded-xl transition flex items-center justify-center"
                >
                  <FaShoppingCart />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
