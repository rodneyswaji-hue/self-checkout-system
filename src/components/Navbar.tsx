import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, login, logout } = useAuth();
  const { cart } = useCart();

  return (
    <header className="flex items-center justify-between p-4 bg-blue-600 text-white">
      <div className="font-bold">Supermarket</div>
      <div className="flex gap-4 items-center">
        <div>Items: {cart.length}</div>
        {user ? (
          <>
            <div>{user.name} ({user.role})</div>
            <button onClick={logout} className="underline">Logout</button>
          </>
        ) : (
          <div className="flex gap-2">
            <button onClick={() => login('u1','Cashier One','cashier')} className="bg-white text-blue-600 px-2 py-1 rounded">Login Cashier</button>
            <button onClick={() => login('a1','Admin','admin')} className="bg-white text-blue-600 px-2 py-1 rounded">Login Admin</button>
          </div>
        )}
      </div>
    </header>
  );
}