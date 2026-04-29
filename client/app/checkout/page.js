'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { clearCartItems } from '../../redux/slices/cartSlice';

export default function Checkout() {
  const router = useRouter();
  const dispatch = useDispatch();

  const { userInfo } = useSelector((state) => state.auth);
  const cart = useSelector((state) => state.cart);

  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!userInfo) {
      router.push('/login');
    }
    if (cart.cartItems.length === 0) {
      router.push('/cart');
    }
  }, [userInfo, router, cart.cartItems.length]);

  const placeOrderHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userInfo.token}`,
        },
      };

      const { data } = await axios.post(
        'http://localhost:5000/api/orders',
        {
          orderItems: cart.cartItems,
          totalPrice: cart.totalPrice,
          shippingAddress: { address, city, postalCode, country },
          paymentMethod: 'Dummy_Payment',
        },
        config
      );

      dispatch(clearCartItems());
      router.push(`/order/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-8 text-gray-800 border-b pb-4">Checkout</h1>
      
      {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-6">{error}</div>}
      
      <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
        <h2 className="text-xl font-bold mb-4 text-gray-700">Shipping Information</h2>
        <form onSubmit={placeOrderHandler}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">Address</label>
            <input type="text" className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary" value={address} onChange={(e) => setAddress(e.target.value)} required />
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">City</label>
              <input type="text" className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary" value={city} onChange={(e) => setCity(e.target.value)} required />
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">Postal Code</label>
              <input type="text" className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} required />
            </div>
          </div>
          
          <div className="mb-8">
            <label className="block text-gray-700 text-sm font-bold mb-2">Country</label>
            <input type="text" className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary" value={country} onChange={(e) => setCountry(e.target.value)} required />
          </div>

          <div className="bg-gray-50 p-6 rounded-lg mb-8 border border-gray-200">
            <h3 className="font-bold text-lg mb-2">Order Summary</h3>
            <div className="flex justify-between mb-2"><span className="text-gray-600">Items:</span><span>${cart.itemsPrice}</span></div>
            <div className="flex justify-between mb-2"><span className="text-gray-600">Shipping:</span><span>${cart.shippingPrice}</span></div>
            <div className="flex justify-between mb-2"><span className="text-gray-600">Tax:</span><span>${cart.taxPrice}</span></div>
            <div className="flex justify-between font-bold text-xl border-t pt-2 mt-2"><span>Total:</span><span className="text-secondary">${cart.totalPrice}</span></div>
          </div>
          
          <button type="submit" disabled={loading} className={`w-full bg-primary hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded shadow-md transition uppercase tracking-wider ${loading ? 'opacity-50' : ''}`}>
            {loading ? 'Processing...' : 'Place Order'}
          </button>
        </form>
      </div>
    </div>
  );
}
