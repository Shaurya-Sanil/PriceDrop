"use client";

import { useState } from 'react';
import ProductCard from './ProductCard';
import { Product } from '@/types';

interface TrackedProductsSearchProps {
  products: Product[];
}

export default function TrackedProductsSearch({ products }: TrackedProductsSearchProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products?.filter(product =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-center">
        <input
          type="text"
          placeholder="Search tracked products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="searchbar-input max-w-md"
        />
      </div>

      <div className="flex flex-wrap gap-x-8 gap-y-16">
        {filteredProducts.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && searchTerm && (
        <p className="text-center text-gray-500 mt-8">
          No products found matching "{searchTerm}"
        </p>
      )}

      {filteredProducts.length === 0 && !searchTerm && (
        <p className="text-center text-gray-500 mt-8">
          No products are currently being tracked. Add a product to get started!
        </p>
      )}
    </div>
  );
} 