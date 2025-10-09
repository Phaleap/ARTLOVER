import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Menu, X } from "lucide-react";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartItems } = useContext(CartContext);

  return (
    <header className="flex justify-center py-3 px-4 bg-transparent">
      <nav className="bg-black rounded-xl w-full max-w-5xl text-white flex items-center justify-between px-6 py-3 relative">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-white">
          ARTLOVER
        </Link>

        {/* Hamburger (mobile) */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Navigation Links */}
        <ul
          className={`absolute md:static rounded-2xl top-full left-0 w-full md:w-auto bg-black md:flex md:items-center md:gap-6 list-none p-4 md:p-0 rounded-b-xl transition-all duration-300 ease-in-out ${
            isMenuOpen
              ? "opacity-100 visible"
              : "opacity-0 invisible md:visible md:opacity-100"
          }`}
        >
          <li className="my-2 md:my-0">
            <Link to="/shop" className="text-white hover:text-gray-300">
              SHOP
            </Link>
          </li>

          <li className="my-2 md:my-0">
            <Link to="/historypart" className="text-white hover:text-gray-300">
              HISTORY
            </Link>
          </li>

          <li className="my-2 md:my-0">
            <Link to="/artistpart" className="text-white hover:text-gray-300">
              ARTIST
            </Link>
          </li>

          <li className="my-2 md:my-0">
            <Link to="/contact" className="text-white hover:text-gray-300">
              CONTACT
            </Link>
          </li>

          {/* Cart Icon */}
          <li className="relative my-2 md:my-0">
            <Link to="/cart" className="text-white hover:text-gray-300">
              <ShoppingCart size={22} />
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full text-xs font-bold px-1.5 py-0.5">
                  {cartItems.length}
                </span>
              )}
            </Link>
          </li>

          {/* Login */}
          <li className="mt-3 md:mt-0">
            <Link
              to="/login"
              className="bg-white text-black font-semibold px-4 py-2 rounded-lg hover:bg-gray-200"
            >
              LOG IN
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
