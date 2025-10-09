import React from 'react'
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <div>
       <footer className="bg-gray-50 text-gray-300 py-10 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">

        <div>
          <h2 className="text-2xl font-bold text-black">ARTLOVER</h2>
          <p className="mt-4 text-sm text-gray-400">
            At ArtLover, we bring you carefully curated masterpieces from the world’s most celebrated artists. Every piece tells a story, inspires creativity, and adds timeless beauty to your space. Buy art with us and own more than just a painting – own a piece of history and passion.
          </p>
        </div>


        <div>
          <h3 className="text-lg font-semibold text-black">Shop</h3>
          <ul className="mt-4 space-y-2">
            <li><p href="#" >Vincent van Gogh</p></li>
            <li><p href="#" >Claude Monet</p></li>
            <li><p href="#" >Salvador Dalí</p></li>
          </ul>
        </div>


        <div>
          <h3 className="text-lg font-semibold text-black">Help</h3>
          <ul className="mt-4 space-y-2">
            <li><p href="#" >FAQs</p></li>
            <li><p href="#" >Shipping & Returns</p></li>
            <li><p href="#" >Size Guide</p></li>
            <li><p href="#" >Contact Us</p></li>
          </ul>
        </div>


        <div>
          <h3 className="text-lg font-semibold text-black">Follow Us</h3>
          <div className="flex mt-4 space-x-4">
            <a href="https://web.facebook.com/zuck"><FaFacebook /></a>
            <a href="https://www.instagram.com/zuck/"><FaInstagram /></a>
            <a href="https://youtu.be/dQw4w9WgXcQ?si=opb2OnqAA0hr03V5"><FaYoutube /></a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} ARTLOVER. All rights reserved.
      </div>
    </footer>
    </div>
  )
}

export default Footer
