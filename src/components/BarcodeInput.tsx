import React, { useRef } from 'react';
import { products as seed } from '../data/products';
import { useCart } from '../context/CartContext';

export default function BarcodeInput() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { addToCart } = useCart();

  function handleScan() {
    const code = inputRef.current?.value.trim();
    if (!code) return;
    const product = seed.find(p => p.barcode === code);
    if (product) addToCart(product, 1);
    inputRef.current!.value = '';
    inputRef.current!.focus();
  }

  return (
    <div>
      <input ref={inputRef} placeholder="Scan barcode" onKeyDown={(e) => { if (e.key === 'Enter') handleScan(); }} className="border px-2 py-1" autoFocus />
      <button onClick={handleScan} className="ml-2 bg-blue-600 text-white px-2 py-1">Add</button>
    </div>
  );
}