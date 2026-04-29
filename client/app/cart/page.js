'use client';

import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { Trash2 } from 'lucide-react';
import { addToCart, removeFromCart } from '../../redux/slices/cartSlice';
import { useRouter } from 'next/navigation';

export default function Cart() {
  const dispatch = useDispatch();
  const router = useRouter();
  
  const { cartItems } = useSelector((state) => state.cart);

  const addToCartHandler = (product, qty) => {
    dispatch(addToCart({ ...product, quantity: Number(qty) }));
  };

  const removeFromCartHandler = (id) => {
    dispatch(removeFromCart(id));
  };

  const checkoutHandler = () => {
    router.push('/login?redirect=/checkout');
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="bg-indigo-50 text-indigo-800 p-6 rounded-lg text-center shadow-sm">
          Your cart is empty.{' '}
          <Link href="/" className="font-bold underline hover:text-indigo-600">
            Go Back
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div key={item._id} className="flex flex-col sm:flex-row items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center space-x-4 w-full sm:w-auto mb-4 sm:mb-0">
                  <div className="w-20 h-20 bg-gray-200 rounded overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <Link href={`/product/${item._id}`} className="font-semibold text-lg hover:text-primary transition">
                      {item.title}
                    </Link>
                    <div className="text-secondary font-bold">${item.price}</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 w-full sm:w-auto justify-between sm:justify-end">
                  <select
                    value={item.quantity}
                    onChange={(e) => addToCartHandler(item, Number(e.target.value))}
                    className="p-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                  >
                    {[...Array(item.stock).keys()].map((x) => (
                      <option key={x + 1} value={x + 1}>
                        {x + 1}
                      </option>
                    ))}
                  </select>
                  
                  <button
                    onClick={() => removeFromCartHandler(item._id)}
                    className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded transition"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 h-fit sticky top-20">
            <h2 className="text-xl font-bold mb-4 border-b pb-4">Order Summary</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Items ({cartItems.reduce((acc, item) => acc + item.quantity, 0)})</span>
                <span className="font-semibold">
                  ${cartItems.reduce((acc, item) => acc + item.quantity * item.price, 0).toFixed(2)}
                </span>
              </div>
            </div>
            
            <button
              onClick={checkoutHandler}
              disabled={cartItems.length === 0}
              className={`w-full py-3 px-4 rounded-md font-bold text-white uppercase tracking-wider transition ${
                cartItems.length === 0 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-primary hover:bg-indigo-700 shadow-md hover:shadow-lg'
              }`}
            >
              Proceed To Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
