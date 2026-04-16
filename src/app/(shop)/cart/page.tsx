'use client';

import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getCart, updateCartItem, removeCartItem, clearCart } from '@/services/cartService';
import Image from 'next/image';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { FaTrash, FaMinus, FaPlus } from 'react-icons/fa';
import { useRouter } from 'next/navigation';

export default function CartPage() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const { data: cartData, isLoading } = useQuery({
    queryKey: ['cart'],
    queryFn: getCart,
  });

  const cartInfo = cartData?.data;
  const products = cartInfo?.products || [];

  const updateMutation = useMutation({
    mutationFn: ({ id, count }: { id: string; count: number }) => updateCartItem(id, count),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      toast.success('Cart updated successfully');
    },
    onError: () => toast.error('Failed to update cart'),
  });

  const removeMutation = useMutation({
    mutationFn: (id: string) => removeCartItem(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      toast.success('Item removed from cart');
    },
    onError: () => toast.error('Failed to remove item'),
  });

  const clearMutation = useMutation({
    mutationFn: clearCart,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      toast.success('Cart cleared completely');
    },
    onError: () => toast.error('Failed to clear cart'),
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16 flex justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary"></div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center text-center">
        <div className="text-6xl mb-6">🛒</div>
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Your cart is empty!</h2>
        <p className="text-gray-500 mb-8 max-w-md">Looks like you haven't added anything to your cart yet. Browse our products and find something you love.</p>
        <Link href="/shop" className="bg-primary hover:bg-primary-hover text-white px-8 py-3 rounded-xl font-semibold shadow-lg transition">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="lg:w-2/3">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 flex justify-between items-center border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-800">Cart Items ({cartData?.numOfCartItems})</h2>
              <button 
                onClick={() => clearMutation.mutate()} 
                disabled={clearMutation.isPending}
                className="text-red-500 hover:text-red-700 text-sm font-medium flex items-center gap-2 transition"
              >
                <FaTrash /> Clear Cart
              </button>
            </div>
            
            <div className="divide-y divide-gray-100">
              {products.map((item: any) => (
                <div key={item._id} className="p-6 flex flex-col sm:flex-row items-center gap-6 group hover:bg-gray-50 transition">
                  <div className="w-24 h-24 relative rounded-xl overflow-hidden bg-white border border-gray-100 p-2 flex-shrink-0">
                     <Image src={item.product.imageCover} alt={item.product.title} fill className="object-contain mix-blend-multiply" crossOrigin="anonymous"/>
                  </div>
                  
                  <div className="flex-1 text-center sm:text-left">
                    <Link href={`/product/${item.product._id}`} className="font-semibold text-gray-800 hover:text-primary transition line-clamp-1 mb-1">
                      {item.product.title}
                    </Link>
                    <p className="text-sm text-gray-500 mb-2">{item.product.category?.name || 'Item'}</p>
                    <p className="font-bold text-primary">EGP {item.price}</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm">
                      <button 
                        onClick={() => updateMutation.mutate({ id: item.product._id, count: item.count - 1 })}
                        disabled={item.count <= 1 || updateMutation.isPending}
                        className="px-3 py-2 text-gray-500 hover:bg-gray-100 disabled:opacity-50 transition"
                      >
                        <FaMinus size={10} />
                      </button>
                      <span className="w-10 text-center font-medium text-sm">{item.count}</span>
                      <button 
                         onClick={() => updateMutation.mutate({ id: item.product._id, count: item.count + 1 })}
                         disabled={updateMutation.isPending}
                         className="px-3 py-2 text-primary hover:bg-green-50 transition"
                      >
                        <FaPlus size={10} />
                      </button>
                    </div>

                    <button 
                      onClick={() => removeMutation.mutate(item.product._id)}
                      disabled={removeMutation.isPending}
                      className="text-gray-400 hover:text-red-500 transition p-2 rounded-full hover:bg-red-50"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:w-1/3">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
            <h2 className="text-lg font-bold text-gray-800 mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-medium text-gray-800">EGP {cartInfo?.totalCartPrice}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="font-medium text-green-500">Free</span>
              </div>
              <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
                <span className="font-bold text-gray-800">Total</span>
                <span className="text-xl font-bold text-primary">EGP {cartInfo?.totalCartPrice}</span>
              </div>
            </div>

            <button 
              onClick={() => router.push('/checkout')}
              className="w-full bg-primary hover:bg-primary-hover text-white py-3.5 rounded-xl font-semibold shadow-lg shadow-primary/30 transition-all mb-4"
            >
              Proceed to Checkout
            </button>
            <Link href="/shop" className="block w-full text-center text-sm font-medium text-primary hover:text-primary-hover transition">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
