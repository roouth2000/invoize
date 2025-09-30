import React, { useState, useEffect } from "react";
import axios from "axios";

export default function Order() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [numPersons, setNumPersons] = useState(12);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(import.meta.env.VITE_API_BASE_URL + "/api/products");
        alert(res.data);
        setProducts(res.data);
      } catch (err) {
        setError("Failed to load products.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const addToCart = (product) => {
    setCart((prev) => {
      const itemExists = prev.find((item) => item._id === product._id);
      if (itemExists) {
        return prev.map((item) =>
          item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, amount) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item._id === id ? { ...item, quantity: item.quantity + amount } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const discount = cart.reduce(
    (total, item) => total + (item.discountPrice ? (item.discountPrice - item.price) * item.quantity : 0),
    0
  );
  const tax = 40000;
  const total = subtotal - discount + tax;

  return (
    <div>
      <h2 className="text-xl font-semibold dark:text-white">Special Discount Today</h2>

      {loading && <p>Loading products...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && !error && (
        <div className="grid grid-cols-3 gap-4 h-40">
          {/* Product List */}
          <div className="col-span-2 overflow-y-auto scrollbar-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-4 bg-base-100">
              {products.map((product) => (
                <div key={product._id} className="dark:bg-gray-700 dark:text-white border border-gray-300 dark:border-gray-600 rounded-lg shadow-md p-4">
                  <img src={product.image} alt={product.name} className="w-full h-32 object-cover rounded-md" />
                  <p className="text-sm text-gray-500 mt-2">Available: {product.available}</p>
                  <h2 className="font-semibold text-lg">{product.name}</h2>
                  <p className="text-red-500 text-sm">
                    <span className="line-through text-gray-400">{`Rp ${product.discountPrice.toLocaleString()}`}</span>
                  </p>
                  <p className="text-xl font-bold">{`Rp ${product.price.toLocaleString()}`}</p>
                  <button onClick={() => addToCart(product)} className="bg-black text-white px-4 py-2 mt-3 w-full rounded-md">
                    Order
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Current Order */}
          <div className="dark:bg-gray-700 dark:text-white border border-gray-300 dark:border-gray-600 p-4 rounded-lg shadow-md">
            <h2 className="text-lg font-bold dark:text-white">Current Order</h2>
            <div className="mt-4 h-72 overflow-y-auto scrollbar-hidden">
              {cart.length === 0 ? (
                <p className="text-gray-500">No items in cart</p>
              ) : (
                cart.map((item) => (
                  <div key={item._id} className="flex items-center justify-between dark:bg-gray-600 p-2 rounded-md shadow mt-5">
                    <div className="flex items-center">
                      <img src={item.image} alt={item.name} className="w-12 h-12 rounded-md" />
                      <div className="ml-3">
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-green-500">{`Rp ${item.price.toLocaleString()} x${item.quantity}`}</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <button onClick={() => updateQuantity(item._id, -1)} className="bg-gray-200 dark:bg-gray-500 px-3 py-1 rounded-md">-</button>
                      <span className="px-4">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item._id, 1)} className="bg-gray-200 dark:bg-gray-500 px-3 py-1 rounded-md">+</button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Payment Summary */}
            <div className="mt-6 dark:bg-gray-600 bg-gray-100 p-4 rounded-lg shadow-md">
              <h2 className="text-lg font-bold">Payment Summary</h2>
              <p className="mt-2">Subtotal: <span className="font-semibold">{`Rp ${subtotal.toLocaleString()}`}</span></p>
              <p className="mt-2">Discount Sales: <span className="text-red-500">{`-Rp ${discount.toLocaleString()}`}</span></p>
              <p className="mt-2">Total Tax: <span className="font-semibold">{`Rp ${tax.toLocaleString()}`}</span></p>
              <h2 className="mt-2 text-xl font-bold text-green-500">{`Rp ${total.toLocaleString()}`}</h2>
              <button className="bg-black text-white px-4 py-2 mt-3 w-full rounded-md">Order Now</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
