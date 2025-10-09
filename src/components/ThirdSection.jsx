import React from "react";

const ThirdSection = () => {
  return (
    <section className="bg-beige min-h-[100vh] flex items-center justify-center px-6 py-16 text-center">
      <div className="max-w-5xl">
        <h1
          style={{
            fontFamily: "Italiana",
            fontSize: "clamp(1.5rem, 4vw, 3.75rem)", // responsive font size
            lineHeight: "1.6",
            color: "#333",
          }}
        >
          – Art enriches our lives, sparks creativity, and inspires emotions we
          can’t always put into words. It helps us see the world differently,
          connect with ourselves, and find beauty in everyday moments.
        </h1>
      </div>
    </section>
  );
};

export default ThirdSection;
