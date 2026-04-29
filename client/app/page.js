'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/products');
        setProducts(data.products || []);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching products', error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div>
      <section className="bg-primary text-white rounded-2xl p-8 mb-12 flex flex-col items-center justify-center text-center shadow-lg">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Welcome to Shopora</h1>
        <p className="text-lg md:text-xl text-indigo-100 max-w-2xl mb-8">
          Discover our exclusive collection of premium products. Quality meets style.
        </p>
      </section>

      <h2 className="text-3xl font-bold mb-8 text-gray-800 border-b pb-4">Latest Products</h2>

      {loading ? (
        <div className="flex justify-center my-20">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary"></div>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center text-gray-500 py-10">No products found.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product._id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <Link href={`/product/${product._id}`}>
                <div className="h-48 bg-gray-200 overflow-hidden">
                  {/* Assuming image is a URL or path */}
                  <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
                </div>
              </Link>
              <div className="p-5">
                <Link href={`/product/${product._id}`}>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 hover:text-primary truncate">{product.title}</h3>
                </Link>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-xl font-bold text-secondary">${product.price}</span>
                  <Link href={`/product/${product._id}`} className="text-sm bg-primary text-white px-3 py-1.5 rounded hover:bg-indigo-700 transition">
                    Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
