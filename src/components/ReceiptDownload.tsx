import React from 'react';
import { useCart } from '../context/CartContext';

export default function ReceiptDownload() {
  const { cart, subtotal, tax, total, clearCart } = useCart();

  function download() {
    const lines = [
      '--- Receipt ---',
      ...cart.map(i => `${i.product.name} x${i.quantity}  KES ${i.product.price * i.quantity}`),
      `Subtotal: KES ${subtotal}`,
      `Tax: KES ${tax}`,
      `Total: KES ${total}`,
      'Thank you!'
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `receipt-${Date.now()}.txt`; a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex gap-2">
      <button onClick={download} className="bg-gray-800 text-white px-3 py-1 rounded">Download Receipt</button>
      <button onClick={clearCart} className="bg-red-600 text-white px-3 py-1 rounded">Clear</button>
    </div>
  );
}