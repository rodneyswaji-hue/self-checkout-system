import React from 'react';
import Navbar from './components/Navbar';
import Products from './pages/Products';
import Checkout from './pages/Checkout';
import Admin from './pages/Admin';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen bg-gray-100">
          <Navbar />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <main className="col-span-2"><Products /></main>
            <aside className="col-span-1"><Checkout /></aside>
          </div>
          <div className="p-4"><Admin /></div>
        </div>
      </CartProvider>
    </AuthProvider>
  );
}