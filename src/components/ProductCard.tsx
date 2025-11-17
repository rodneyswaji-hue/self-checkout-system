import React from 'react';
import type { Product } from '../types';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  return (
    <div className="p-4 border rounded">
      <img src={product.image} alt={product.name} className="w-28 h-28 object-cover" />
      <h3 className="font-semibold">{product.name}</h3>
      <div>KES {product.price}</div>
      <div className="flex gap-2 mt-2">
        <button onClick={() => addToCart(product, 1)} className="bg-blue-600 text-white px-2 py-1 rounded">Add</button>
      </div>
    </div>
  );
}