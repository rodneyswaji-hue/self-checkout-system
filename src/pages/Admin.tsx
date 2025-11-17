import React, { useState } from 'react';
import { products as seed } from '../data/products';
import type { Product } from '../types';

export default function Admin() {
  const [items, setItems] = useState<Product[]>(() => [...seed]);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState<Partial<Product>>({});

  function startAdd() { setEditing({ id: Date.now(), name: '', price: 0, barcode: '', image: '', category: '' }); setForm({}); }
  function save() {
    if (!editing) return;
    const p: Product = { ...(editing as Product), ...(form as Product) } as Product;
    setItems(prev => {
      const exists = prev.find(x => x.id === p.id);
      if (exists) return prev.map(x => x.id === p.id ? p : x);
      return [...prev, p];
    });
    setEditing(null);
  }

  function remove(id: number) { setItems(prev => prev.filter(i => i.id !== id)); }

  return (
    <div className="p-4">
      <h2 className="text-xl">Admin</h2>
      <button onClick={startAdd} className="bg-green-600 text-white px-2 py-1 rounded">Add Product</button>

      <div className="mt-4">
        {items.map(i => (
          <div key={i.id} className="flex justify-between p-2 border-b">
            <div>{i.name} - KES {i.price}</div>
            <div className="flex gap-2">
              <button onClick={() => { setEditing(i); setForm(i); }} className="underline">Edit</button>
              <button onClick={() => remove(i.id)} className="text-red-500">Delete</button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="mt-4 p-2 border rounded">
          <input value={form.name as string || ''} onChange={e => setForm(s => ({ ...s, name: e.target.value }))} placeholder="name" className="border px-2 py-1 w-full" />
          <input value={String(form.price || '')} onChange={e => setForm(s => ({ ...s, price: Number(e.target.value) }))} placeholder="price" className="border px-2 py-1 w-full mt-2" />
          <input value={form.barcode as string || ''} onChange={e => setForm(s => ({ ...s, barcode: e.target.value }))} placeholder="barcode" className="border px-2 py-1 w-full mt-2" />
          <div className="flex gap-2 mt-2">
            <button onClick={save} className="bg-blue-600 text-white px-2 py-1 rounded">Save</button>
            <button onClick={() => setEditing(null)} className="border px-2 py-1 rounded">Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
