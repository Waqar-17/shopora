'use client';

import Link from 'next/link';
import { useSelector, useDispatch } from 'react-redux';
import { ShoppingCart, User as UserIcon, LogOut } from 'lucide-react';
import { logout } from '../redux/slices/authSlice';

export default function Navbar() {
  const { cartItems } = useSelector((state) => state.cart);
  const { userInfo } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <nav className="bg-primary text-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          Shopora
        </Link>
        <div className="flex items-center space-x-6">
          <Link href="/cart" className="relative flex items-center hover:text-accent transition">
            <ShoppingCart className="w-6 h-6" />
            <span className="ml-1 hidden sm:inline">Cart</span>
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {cartItems.reduce((a, c) => a + c.quantity, 0)}
              </span>
            )}
          </Link>
          {userInfo ? (
            <div className="relative group flex items-center space-x-4">
              <span className="flex items-center space-x-1 cursor-pointer">
                <UserIcon className="w-5 h-5" />
                <span className="hidden sm:inline">{userInfo.name}</span>
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center text-sm bg-indigo-700 px-3 py-1 rounded hover:bg-indigo-800 transition"
              >
                <LogOut className="w-4 h-4 mr-1" />
                Logout
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="flex items-center hover:text-accent transition"
            >
              <UserIcon className="w-5 h-5 mr-1" />
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
