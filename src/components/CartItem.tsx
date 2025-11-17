import React from 'react';
import type { CartItem } from '../types';
import { useCart } from '../context/CartContext';

export default function CartItemRow({ item }: { item: CartItem }) {
  const { changeQty, removeFromCart, applyDiscountToItem } = useCart();

  return (
    <div className="flex items-center justify-between p-2 border-b">
      <div className="flex items-center gap-3">
        <img src={item.product.image} className="w-12 h-12 object-cover" />
        <div>
          <div className="font-semibold">{item.product.name}</div>
          <div>KES {item.product.price}</div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button onClick={() => changeQty(item.product.id, item.quantity - 1)} className="px-2">-</button>
        <div>{item.quantity}</div>
        <button onClick={() => changeQty(item.product.id, item.quantity + 1)} className="px-2">+</button>
        <input type="number" placeholder="discount" className="w-20 border px-1" onBlur={(e) => applyDiscountToItem(item.product.id, Number(e.currentTarget.value) || 0)} />
        <button onClick={() => removeFromCart(item.product.id)} className="text-red-500">Remove</button>
      </div>
    </div>
  );
}