'use client';

import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getCategories, getBrands } from '@/services/productService';
import api from '@/lib/axios';
import ProductCard from '@/components/ui/ProductCard';
import { FaSearch, FaFilter } from 'react-icons/fa';

export default function ShopPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [sort, setSort] = useState('');

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
  });

  const { data: brands } = useQuery({
    queryKey: ['brands'],
    queryFn: getBrands,
  });

  // Fetch products with filters
  const fetchProducts = async () => {
    const params: any = {};
    if (selectedCategory) params.category = selectedCategory;
    if (selectedBrand) params.brand = selectedBrand;
    if (sort) params.sort = sort;
    
    const { data } = await api.get('/products', { params });
    
    // Filter by search term on client side since generic API might not have keyword search
    let filtered = data.data;
    if (searchTerm) {
      filtered = filtered.filter((p: any) => p.title.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    return filtered;
  };

  const { data: products, isLoading } = useQuery({
    queryKey: ['filtered_products', selectedCategory, selectedBrand, sort, searchTerm],
    queryFn: fetchProducts,
  });

  return (
    <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
      
      {/* Sidebar Filters */}
      <aside className="w-full md:w-64 flex-shrink-0">
         <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm sticky top-24">
            <h3 className="text-lg font-bold flex items-center gap-2 mb-6">
              <FaFilter className="text-primary"/> Filters
            </h3>
            
            {/* Categories */}
            <div className="mb-6">
              <h4 className="font-semibold mb-3 text-sm text-gray-800">Category</h4>
              <div className="flex flex-col gap-2 max-h-48 overflow-y-auto custom-scrollbar">
                 <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                    <input type="radio" name="category" checked={selectedCategory === ''} onChange={() => setSelectedCategory('')} className="accent-primary" />
                    All Categories
                 </label>
                 {categories?.map((c: any) => (
                    <label key={c._id} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                      <input type="radio" name="category" checked={selectedCategory === c._id} onChange={() => setSelectedCategory(c._id)} className="accent-primary" />
                      {c.name}
                    </label>
                 ))}
              </div>
            </div>

            {/* Brands */}
            <div className="mb-6">
              <h4 className="font-semibold mb-3 text-sm text-gray-800">Brand</h4>
              <div className="flex flex-col gap-2 max-h-48 overflow-y-auto custom-scrollbar">
                 <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                    <input type="radio" name="brand" checked={selectedBrand === ''} onChange={() => setSelectedBrand('')} className="accent-primary" />
                    All Brands
                 </label>
                 {brands?.map((b: any) => (
                    <label key={b._id} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                      <input type="radio" name="brand" checked={selectedBrand === b._id} onChange={() => setSelectedBrand(b._id)} className="accent-primary" />
                      {b.name}
                    </label>
                 ))}
              </div>
            </div>

            <button onClick={() => { setSelectedBrand(''); setSelectedCategory(''); setSearchTerm(''); setSort(''); }} 
                    className="w-full text-center text-sm font-semibold text-red-500 hover:text-red-700 hover:bg-red-50 py-2 rounded-lg transition mt-4">
              Clear All Filters
            </button>
         </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        {/* Banner */}
        <div className="bg-gradient-to-r from-primary to-green-400 rounded-2xl p-8 text-white mb-8 shadow-lg">
           <h2 className="text-3xl font-bold mb-2">Shop All Products</h2>
           <p className="opacity-90">Find everything you need in one place with the best prices.</p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
           <div className="relative w-full sm:w-96 flex items-center bg-gray-50 rounded-lg border border-gray-200 focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition overflow-hidden">
             <span className="pl-4 text-gray-400"><FaSearch /></span>
             <input type="text" placeholder="Search by name..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} 
                    className="w-full px-4 py-2.5 bg-transparent outline-none text-sm text-gray-800" />
           </div>

           <div className="flex items-center gap-3 w-full sm:w-auto">
             <span className="text-sm font-medium text-gray-600 whitespace-nowrap">Sort by:</span>
             <select value={sort} onChange={(e) => setSort(e.target.value)} className="w-full sm:w-auto bg-gray-50 border border-gray-200 text-sm rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary">
               <option value="">Default sorting</option>
               <option value="price">Price: Low to High</option>
               <option value="-price">Price: High to Low</option>
               <option value="ratingsAverage">Highest Rated</option>
             </select>
           </div>
        </div>

        {/* Grid */}
        {isLoading ? (
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
               {[...Array(12)].map((_, i) => <div key={i} className="w-full h-80 bg-gray-200 animate-pulse rounded-2xl" />)}
           </div>
        ) : products?.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
             {products.map((product: any) => (
                <ProductCard key={product._id} item={product} />
             ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center p-16 bg-gray-50 rounded-2xl border border-gray-100">
             <div className="text-4xl mb-4">🔍</div>
             <h3 className="text-xl font-bold text-gray-800 mb-2">No products found</h3>
             <p className="text-gray-500 text-center max-w-md">Try adjusting your filters or search terms to find what you're looking for.</p>
          </div>
        )}
      </main>
    </div>
  );
}
