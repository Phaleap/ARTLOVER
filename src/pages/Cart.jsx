import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";

const Cart = () => {
  const { cartItems, removeFromCart, clearCart } = useContext(CartContext);

  const handleBuyAll = () => {
  if (cartItems.length === 0) return;

  // For now, just alert the total items
  alert(`Thank you for buying ${cartItems.length} item(s)!`);
  
  // Optionally, clear the cart after purchase
  clearCart();
};


  if (cartItems.length === 0) {
    return (
      <div>
        <Navbar />
        <div className="h-screen flex flex-col justify-center items-center">
          <h1 className="text-2xl font-semibold mb-4">Your cart is empty</h1>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div className="h-screen flex flex-col items-center bg-neutral-100 p-6 gap-6">
        {cartItems.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-[#e2dcd5] rounded-2xl shadow-xl flex flex-col md:flex-row items-center justify-between w-full max-w-5xl p-6"
          >
            <img
              className="w-100 rounded-2xl object-cover shadow-md"
              src={item.image}
              alt={item.name}
            />
            <div className="mt-6 md:mt-0 md:ml-8 flex flex-col gap-4">
              <h1 className="text-3xl font-bold text-gray-800">{item.name}</h1>
              <p className="text-gray-700 text-lg max-w-md leading-relaxed">
                {item.history}
              </p>
              <p className="text-2xl font-semibold text-gray-800">{item.price}</p>

              <div className="flex gap-3 mt-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => removeFromCart(item.id)}
                  className="flex items-center justify-center gap-2 bg-red-600 text-white px-6 py-3 rounded-xl shadow-md hover:bg-red-700 transition-all"
                >
                  Remove
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={clearCart}
          className="mt-6 px-8 py-4 bg-gray-800 text-white rounded-2xl shadow-md hover:bg-gray-700 transition"
        >
          Clear Cart
        </motion.button> 
        <motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  onClick={handleBuyAll}
  className="mt-6 px-8 py-4 bg-green-600 text-white rounded-2xl shadow-md hover:bg-green-700 transition"
>
  Buy All
</motion.button>

      </div>
    </div>
  );
};

export default Cart;
