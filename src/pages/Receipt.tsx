import React from 'react';
import { useCart } from '../context/CartContext';

export default function Receipt() {
  const { cart, subtotal, tax, total } = useCart();
  return (
    <div className="p-4 bg-white shadow max-w-md">
      <h3 className="text-center font-bold">Receipt</h3>
      <div>
        {cart.map(i => (
          <div key={i.product.id} className="flex justify-between py-1">
            <div>{i.product.name} x{i.quantity}</div>
            <div>KES {i.product.price * i.quantity}</div>
          </div>
        ))}
      </div>
      <hr className="my-2" />
      <div>Subtotal: KES {subtotal}</div>
      <div>Tax: KES {tax}</div>
      <div className="font-bold">Total: KES {total}</div>
    </div>
  );
}