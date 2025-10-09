import React from 'react'
import art from "../assets/artClearversion.mp4"
import { Link } from "react-router-dom";

const FifthSection = () => {
  return (
    <div className="min-h-screen flex justify-center items-center bg-[#EBDAC3] px-5 py-10">
      <div className="flex flex-col md:flex-row justify-between items-center gap-10 md:gap-20 w-full max-w-6xl">
        
        {/* Left Side */}
        <div className="text-center md:text-left">
          <h1 style={{ fontFamily: "Italiana", fontSize: "60px", paddingBottom: "30px" }}>
            SHOP NOW
          </h1>

          <p
            style={{
              fontFamily: "Comfortaa",
              maxWidth: "600px",
              fontSize: "25px",
              margin: "0 auto",
            }}
          >
            Bring your favorite art to life in your own space. Owning a masterpiece isn’t just about decoration – it’s about connecting with the passion, creativity, and story behind every brushstroke. Discover, choose, and embrace the artwork that speaks to you, and let your walls tell your story.
          </p>

          <br />
          <Link
            to="/shop"
            className="inline-block px-6 py-2 bg-transparent text-black font-semibold rounded-full text-lg hover:bg-gray-700 hover:text-amber-50 transition-colors duration-300 shadow-md"
          >
            SHOP
          </Link>
        </div>

        {/* Right Side */}
        <div>
          <video
            className="h-[60vh] md:h-[70vh] rounded-2xl object-cover"
            src={art}
            autoPlay
            loop
            muted
            playsInline
          />
        </div>
      </div>
    </div>
  )
}

export default FifthSection
