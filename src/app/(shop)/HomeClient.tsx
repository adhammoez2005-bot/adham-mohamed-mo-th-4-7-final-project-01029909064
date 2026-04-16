'use client';

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { getProducts, getCategories } from '@/services/productService';
import ProductCard from '@/components/ui/ProductCard';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import Image from 'next/image';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import Link from 'next/link';
import { FaEnvelope, FaLeaf, FaTruck, FaShieldAlt, FaApple, FaGooglePlay, FaSyncAlt, FaHeadset } from 'react-icons/fa';

export default function HomeClient() {
  const { data: products, isLoading: isLoadingProducts } = useQuery({
    queryKey: ['products'],
    queryFn: () => getProducts(40),
  });

  const { data: categories, isLoading: isLoadingCategories } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
  });

  return (
    <div className="flex flex-col gap-12 pb-16">
      
      {/* Hero Slider */}
      <section className="w-full">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          pagination={{ clickable: true, bulletActiveClass: 'swiper-pagination-bullet-active bg-white' }}
          navigation
          autoplay={{ delay: 5000 }}
          className="h-[350px] md:h-[500px]"
        >
          <SwiperSlide>
            <div className="w-full h-full relative bg-[url('https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1974')] bg-cover bg-center">
               <div className="absolute inset-0 bg-primary/80 flex items-center">
                  <div className="container mx-auto px-4 md:px-12 flex">
                     <div className="text-left text-white p-4 max-w-xl">
                        <h2 className="text-4xl md:text-5xl lg:text-[54px] font-bold mb-4 leading-tight">Fresh Products Delivered<br />to your Door</h2>
                        <p className="text-lg md:text-xl mb-8 font-medium">Get 20% off your first order</p>
                        <div className="flex gap-4">
                          <Link href="/shop" className="bg-white text-primary hover:bg-gray-50 px-6 sm:px-8 py-2.5 rounded font-bold transition shadow-sm">Shop Now</Link>
                          <Link href="/deals" className="bg-transparent border border-white hover:bg-white/10 text-white px-6 sm:px-8 py-2.5 rounded font-bold transition flex items-center">View Deals</Link>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="w-full h-full relative bg-[url('https://images.unsplash.com/photo-1506617420156-8e4536971650?q=80&w=2023')] bg-cover bg-center">
               <div className="absolute inset-0 bg-primary/80 flex items-center">
                  <div className="container mx-auto px-4 md:px-12 flex">
                     <div className="text-left text-white p-4 max-w-xl">
                        <h2 className="text-4xl md:text-5xl lg:text-[54px] font-bold mb-4 leading-tight">Premium Quality<br />Guaranteed</h2>
                        <p className="text-lg md:text-xl mb-8 font-medium">Fresh from farm to your table</p>
                        <div className="flex gap-4">
                          <Link href="/shop" className="bg-white text-primary hover:bg-gray-50 px-6 sm:px-8 py-2.5 rounded font-bold transition shadow-sm">Shop Now</Link>
                          <Link href="/about" className="bg-transparent border border-white hover:bg-white/10 text-white px-6 sm:px-8 py-2.5 rounded font-bold transition flex items-center">Learn More</Link>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </section>

      {/* Category Grid */}
      <section className="container mx-auto px-4 mt-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-primary inline-block rounded-full"></span>
            Shop By <span className="text-primary">Category</span>
          </h3>
          <Link href="/categories" className="text-gray-500 hover:text-primary transition-colors flex items-center gap-1 text-[15px]">
            View All Categories <span className="text-primary text-lg leading-none">→</span>
          </Link>
        </div>
        
        {isLoadingCategories ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[...Array(12)].map((_, i) => <div key={i} className="h-36 bg-gray-100 animate-pulse rounded-lg" />)}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {categories?.map((cat: any) => (
              <Link href={`/categories/${cat._id}`} key={cat._id} className="block group">
                <div className="flex flex-col items-center justify-center p-4 rounded-lg border border-gray-100 bg-white hover:border-gray-200 hover:shadow-sm transition-all duration-300 h-[140px]">
                  <div className="w-[72px] h-[72px] mb-3 rounded-full overflow-hidden flex items-center justify-center bg-gray-50 border border-transparent group-hover:border-primary/20 transition-colors">
                     <Image src={cat.image} alt={cat.name} width={72} height={72} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" crossOrigin="anonymous" />
                  </div>
                  <span className="text-[13px] text-gray-600 text-center line-clamp-1 group-hover:text-primary transition-colors">{cat.name}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Promo Banners */}
      <section className="container mx-auto px-4 mt-10">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Banner */}
            <div className="bg-primary rounded-2xl p-8 relative overflow-hidden shadow-sm flex flex-col justify-center min-h-[220px]">
               <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
               <div className="absolute bottom-0 left-0 w-40 h-40 bg-black/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/4"></div>
               <div className="relative z-10 w-full max-w-sm">
                 <span className="inline-flex items-center gap-1.5 bg-black/20 text-white text-xs font-bold px-3 py-1 rounded mb-4">
                    🔥 Deal of the Day
                 </span>
                 <h3 className="text-2xl font-bold text-white mb-2 leading-tight">Fresh Organic Fruits</h3>
                 <p className="text-sm text-white/90 mb-4">Get up to 40% off on selected organic fruits</p>
                 <div className="flex items-center gap-2 mb-6">
                    <span className="text-xl font-black text-white">40% OFF</span>
                    <span className="text-xs text-white/80 font-medium">Use code: <strong className="text-white">ORGANIC40</strong></span>
                 </div>
                 <Link href="/shop" className="inline-flex items-center gap-2 bg-white text-primary hover:bg-gray-50 px-5 py-2.5 rounded-full text-sm font-bold transition w-max shadow-sm">
                    Shop Now <span className="text-lg leading-none">→</span>
                 </Link>
               </div>
            </div>

            {/* Right Banner */}
            <div className="bg-gradient-to-r from-orange-500 to-pink-500 rounded-2xl p-8 relative overflow-hidden shadow-sm flex flex-col justify-center min-h-[220px]">
               <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-3xl -translate-y-1/4 translate-x-1/4"></div>
               <div className="relative z-10 w-full max-w-sm">
                 <span className="inline-flex items-center gap-1.5 bg-black/20 text-white text-xs font-bold px-3 py-1 rounded mb-4">
                    🎉 New Arrivals
                 </span>
                 <h3 className="text-2xl font-bold text-white mb-2 leading-tight">Exotic Vegetables</h3>
                 <p className="text-sm text-white/90 mb-4">Discover our latest collection of premium vegetables</p>
                 <div className="flex items-center gap-2 mb-6">
                    <span className="text-xl font-black text-white">25% OFF</span>
                    <span className="text-xs text-white/80 font-medium">Use code: <strong className="text-white">FRESH25</strong></span>
                 </div>
                 <Link href="/shop" className="inline-flex items-center gap-2 bg-white text-orange-500 hover:bg-gray-50 px-5 py-2.5 rounded-full text-sm font-bold transition w-max shadow-sm">
                    Explore Now <span className="text-lg leading-none">→</span>
                 </Link>
               </div>
            </div>
         </div>
      </section>

      {/* Featured Products Grid */}
      <section className="container mx-auto px-4 mt-12 mb-8">
        <div className="flex items-center justify-between mb-6">
           <h3 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center gap-2">
             <span className="w-1.5 h-6 bg-primary inline-block rounded-full"></span>
             Featured <span className="text-primary">Products</span>
           </h3>
        </div>
        {isLoadingProducts ? (
           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
               {[...Array(10)].map((_, i) => <div key={i} className="w-full h-[340px] bg-gray-200 animate-pulse rounded-2xl" />)}
           </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {products?.map((product: any) => (
              <ProductCard key={product._id} item={product} />
            ))}
          </div>
        )}
      </section>

      {/* Newsletter & App Promo Section */}
      <section className="container mx-auto px-4 mt-16 mb-8">
        <div className="bg-[#f0fdf4] rounded-[2.5rem] p-8 md:p-12 lg:p-16 flex flex-col lg:flex-row items-center gap-12 lg:gap-8 justify-between relative overflow-hidden">
           
           {/* Left: Newsletter */}
           <div className="w-full lg:w-1/2 flex flex-col z-10">
              <div className="flex items-center gap-3 mb-6">
                 <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-md">
                    <FaEnvelope size={18} />
                 </div>
                 <div>
                    <h5 className="text-primary font-bold text-[13px] tracking-widest uppercase">Newsletter</h5>
                    <p className="text-gray-500 text-[11px] font-medium">50,000+ subscribers</p>
                 </div>
              </div>
              
              <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-gray-900 mb-4 leading-tight tracking-tight">
                 Get the Freshest Updates <span className="text-primary">Delivered Free</span>
              </h2>
              <p className="text-gray-600 text-[15px] md:text-[17px] mb-8 font-medium">
                 Weekly recipes, seasonal offers & exclusive member perks.
              </p>

              <div className="flex flex-wrap gap-3 mb-8">
                 <div className="bg-white px-4 py-2 rounded-full shadow-sm border border-green-50 flex items-center gap-2 text-[13px] font-bold text-gray-700">
                    <FaLeaf className="text-primary" size={12} /> Fresh Picks Weekly
                 </div>
                 <div className="bg-white px-4 py-2 rounded-full shadow-sm border border-green-50 flex items-center gap-2 text-[13px] font-bold text-gray-700">
                    <FaTruck className="text-primary" size={12} /> Free Delivery Codes
                 </div>
                 <div className="bg-white px-4 py-2 rounded-full shadow-sm border border-green-50 flex items-center gap-2 text-[13px] font-bold text-gray-700">
                    <FaShieldAlt className="text-primary" size={12} /> Members-Only Deals
                 </div>
              </div>

              <form 
                 className="flex flex-col sm:flex-row gap-3"
                 onSubmit={(e) => {
                   e.preventDefault();
                   // Implement subscribe logic here
                 }}
              >
                 <input 
                   autoFocus
                   type="email" 
                   placeholder="you@example.com" 
                   required
                   className="flex-1 px-6 py-4 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-sm text-[15px] placeholder-gray-400" 
                 />
                 <button type="submit" className="bg-primary hover:bg-primary-hover text-white font-bold py-4 px-8 rounded-xl transition-colors shadow-md flex items-center justify-center gap-2">
                    Subscribe <span>&rarr;</span>
                 </button>
              </form>
              <p className="text-[11px] text-gray-400 mt-3 flex items-center gap-1 font-medium">
                 ✨ Unsubscribe anytime. No spam, ever.
              </p>
           </div>

           {/* Right: Mobile App Card */}
           <div className="w-full lg:w-[45%] max-w-[480px] z-10 shrink-0">
              <div className="bg-[#1e293b] rounded-[2rem] p-8 md:p-10 shadow-2xl relative overflow-hidden border border-slate-700/50">
                 {/* Decorative background glows */}
                 <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
                 
                 <div className="flex items-center gap-2 mb-6">
                    <div className="px-3 py-1 rounded-md bg-primary/20 border border-primary/30 text-primary font-bold text-[11px] tracking-wider uppercase flex items-center gap-1.5">
                       📱 Mobile App
                    </div>
                 </div>

                 <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">Shop Faster on Our App</h3>
                 <p className="text-slate-300 text-[14px] md:text-[15px] mb-8">
                    Get app-exclusive deals & 15% off your first order.
                 </p>

                 <div className="flex flex-col gap-3 mb-8">
                    <a href="#" className="flex items-center gap-4 bg-slate-800/80 hover:bg-slate-700 border border-slate-600/50 rounded-xl p-4 transition-colors">
                       <FaApple className="text-white text-3xl" />
                       <div>
                          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wide">Download on</p>
                          <p className="text-white font-bold text-[16px] leading-tight">App Store</p>
                       </div>
                    </a>
                    <a href="#" className="flex items-center gap-4 bg-slate-800/80 hover:bg-slate-700 border border-slate-600/50 rounded-xl p-4 transition-colors">
                       <FaGooglePlay className="text-white text-[28px] ml-0.5" />
                       <div>
                          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wide">Get it on</p>
                          <p className="text-white font-bold text-[16px] leading-tight">Google Play</p>
                       </div>
                    </a>
                 </div>

                 <div className="flex items-center gap-2">
                    <div className="flex text-yellow-400 text-[13px]">
                       ★ ★ ★ ★ ★
                    </div>
                    <span className="text-slate-300 text-[12px] font-medium">4.9 • 100K+ downloads</span>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Bottom Full-width Feature Bar */}
      <div className="w-full bg-[#f4fef8] border-t border-green-100 py-8 lg:py-10 mt-auto">
         <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 divide-y sm:divide-y-0 sm:divide-x divide-green-100">
               
               <div className="flex flex-col sm:flex-row items-center sm:items-start sm:justify-center text-center sm:text-left gap-3 sm:gap-4 pt-4 sm:pt-0">
                  <div className="text-primary text-2xl shrink-0"><FaTruck /></div>
                  <div>
                     <h4 className="font-bold text-gray-800 text-[14px]">Free Shipping</h4>
                     <p className="text-[12px] text-gray-500 mt-1">On orders over 500 EGP</p>
                  </div>
               </div>
               
               <div className="flex flex-col sm:flex-row items-center sm:items-start sm:justify-center text-center sm:text-left gap-3 sm:gap-4 pt-4 sm:pt-0">
                  <div className="text-primary text-2xl shrink-0"><FaSyncAlt /></div>
                  <div>
                     <h4 className="font-bold text-gray-800 text-[14px]">Easy Returns</h4>
                     <p className="text-[12px] text-gray-500 mt-1">14-day return policy</p>
                  </div>
               </div>

               <div className="flex flex-col sm:flex-row items-center sm:items-start sm:justify-center text-center sm:text-left gap-3 sm:gap-4 pt-4 sm:pt-0">
                  <div className="text-primary text-2xl shrink-0"><FaShieldAlt /></div>
                  <div>
                     <h4 className="font-bold text-gray-800 text-[14px]">Secure Payment</h4>
                     <p className="text-[12px] text-gray-500 mt-1">100% secure checkout</p>
                  </div>
               </div>

               <div className="flex flex-col sm:flex-row items-center sm:items-start sm:justify-center text-center sm:text-left gap-3 sm:gap-4 pt-4 sm:pt-0">
                  <div className="text-primary text-2xl shrink-0"><FaHeadset /></div>
                  <div>
                     <h4 className="font-bold text-gray-800 text-[14px]">24/7 Support</h4>
                     <p className="text-[12px] text-gray-500 mt-1">Contact us anytime</p>
                  </div>
               </div>

            </div>
         </div>
      </div>
    </div>
  );
}
