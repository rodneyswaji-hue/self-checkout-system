import React from 'react';
import { useCart } from '../context/CartContext';
import CartItemRow from '../components/CartItem';
import ReceiptDownload from '../components/ReceiptDownload';

export default function Checkout() {
  const { cart, subtotal, tax, total } = useCart();

  return (
    <div className="p-4 border-l">
      <h2 className="text-xl font-bold">Checkout</h2>
      <div>
        {cart.length === 0 ? <p>Cart empty</p> : cart.map(i => <CartItemRow key={i.product.id} item={i} />)}
      </div>
      <div className="mt-4">
        <div>Subtotal: KES {subtotal}</div>
        <div>Tax: KES {tax}</div>
        <div className="font-bold">Total: KES {total}</div>
      </div>
      <div className="mt-4"><ReceiptDownload /></div>
    </div>
  );
}