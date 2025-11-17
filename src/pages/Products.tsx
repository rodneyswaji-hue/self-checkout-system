import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import { products as seed } from '../data/products';
import BarcodeInput from '../components/BarcodeInput';

export default function Products() {
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('All');

  const cats = ['All', ...Array.from(new Set(seed.map(p => p.category || 'Other')))];

  const list = seed.filter(p => (
    (category === 'All' || p.category === category) &&
    (p.name.toLowerCase().includes(q.toLowerCase()) || p.barcode.includes(q))
  ));

  return (
    <div className="p-4">
      <div className="flex gap-2 mb-4">
        <SearchBar value={q} onChange={setQ} />
        <select value={category} onChange={e => setCategory(e.target.value)} className="border px-2">
          {cats.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>

      <div className="mb-4"><BarcodeInput /></div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {list.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}