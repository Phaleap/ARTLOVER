import React from "react";
import { Link } from "react-router-dom";

const SecondSection = () => {
  return (
    <div className="min-h-screen flex justify-center items-center">
      <div
        className="flex flex-col lg:flex-row items-center justify-between p-5 w-full"
      >
        {/* Images */}
        <div className="p-10 lg:p-20 flex flex-col items-center">
          <img
            style={{
              width: "80%",
              borderRadius: "20px",
              transform: "translateY(100px)",
            }}
            src="https://www.singulart.com/blog/wp-content/uploads/2023/04/image-10.png"
            alt="Art"
          />
          <img
            style={{
              width: "100%",
              borderRadius: "20px",
              transform: "translateX(50px) translateY(40px)",
            }}
            src="https://res.cloudinary.com/aenetworks/image/upload/c_fill,w_1200,h_630,g_auto/dpr_auto/f_auto/q_auto:eco/v1/hith-sistine-chape-2"
            alt="Sistine Chapel"
          />
        </div>

        {/* Text Section */}
        <div
          className="px-10 lg:pr-20 text-center lg:text-left"
          style={{ lineHeight: "2" }}
        >
          <h1
            style={{
              fontFamily: "Italianno",
              fontSize: "40px",
            }}
          >
            ARTLOVER
          </h1>
          <p
            style={{
              fontFamily: "Comfortaa",
              fontSize: "20px",
            }}
          >
            ArtLover – Discover, admire, and bring stunning art into your life.
          </p>
          <br />
          <Link
            to="/artistpart"
            className="inline-block px-6 py-2 bg-transparent text-black font-semibold rounded-full text-lg hover:bg-gray-700 hover:text-amber-50 transition-colors duration-300 shadow-md"
          >
            READ MORE
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SecondSection;
