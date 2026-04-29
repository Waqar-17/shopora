'use client';

import { useState, useEffect, use } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../../redux/slices/cartSlice';

export default function ProductDetails({ params }) {
  const unwrappedParams = use(params);
  const id = unwrappedParams.id;
  
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState('');

  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(data);
        setLoading(false);
      } catch (err) {
        setError('Product not found');
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const addToCartHandler = () => {
    dispatch(addToCart({ ...product, quantity: Number(qty) }));
    router.push('/cart');
  };

  if (loading) return <div className="flex justify-center my-20"><div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary"></div></div>;
  if (error) return <div className="text-center text-red-500 my-20 text-xl font-bold">{error}</div>;

  return (
    <div>
      <Link href="/" className="inline-block bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2 px-4 rounded mb-6 transition">
        &larr; Go Back
      </Link>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="bg-gray-100 rounded-xl overflow-hidden shadow-sm border border-gray-200 h-96">
          <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
        </div>
        
        <div className="flex flex-col">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">{product.title}</h1>
          <div className="text-sm text-gray-500 mb-4 uppercase tracking-wider">{product.category}</div>
          
          <div className="border-t border-b py-4 my-4">
            <span className="text-3xl font-bold text-secondary">${product.price}</span>
          </div>
          
          <p className="text-gray-700 leading-relaxed mb-6">
            {product.description}
          </p>
          
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-100 mb-6">
            <div className="flex justify-between items-center mb-4 pb-4 border-b">
              <span className="font-semibold">Status:</span>
              <span className={product.stock > 0 ? 'text-green-600 font-bold' : 'text-red-600 font-bold'}>
                {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>
            
            {product.stock > 0 && (
              <div className="flex justify-between items-center mb-6">
                <span className="font-semibold">Quantity:</span>
                <select 
                  value={qty} 
                  onChange={(e) => setQty(e.target.value)}
                  className="block w-24 p-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                >
                  {[...Array(product.stock).keys()].map((x) => (
                    <option key={x + 1} value={x + 1}>
                      {x + 1}
                    </option>
                  ))}
                </select>
              </div>
            )}
            
            <button
              onClick={addToCartHandler}
              disabled={product.stock === 0}
              className={`w-full py-3 px-4 rounded-md font-bold text-white uppercase tracking-wider transition ${
                product.stock === 0 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-primary hover:bg-indigo-700 shadow-md hover:shadow-lg'
              }`}
            >
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
