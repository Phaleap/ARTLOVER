import React, { useState, useEffect } from 'react';

const FirstSection = () => {

  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    // Add event listener
    window.addEventListener('resize', handleResize);


    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []); 

  const isMobile = windowWidth < 768; 


  const mainTitleSize = isMobile ? '48px' : '100px';
  const subtitleSize = isMobile ? '20px' : '40px';
  const subtitlePadding = isMobile ? '0 20px' : '0'; 

  return (
    <div>
      <div 
        style={{
          height: "90vh",
          width: "100%",
          alignItems: "center",
          boxSizing: "border-box",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundAttachment: "fixed",
          backgroundImage:
            "url(https://www.singulart.com/blog/wp-content/uploads/2023/10/Famous-Portrait-Paintings-848x530-1.jpg)"
        }}>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "85vh",
            flexDirection: "column"
          }}
        >
          <h1
            style={{
              color: "white",
              fontFamily: "Italiana, sans-serif",

              fontSize: mainTitleSize, 
              fontWeight: "bold",
              textAlign: "center",
              letterSpacing: "3px"
            }}
          >
            ARTLOVER
          </h1>
          <h1
            style={{
              color: "white",
              fontFamily: "Quicksand",
              fontSize: subtitleSize, 
              fontWeight: "bold",
              textAlign: "center",
              letterSpacing: "3px",
              padding: subtitlePadding 
            }}
          >
            A place where creativity lives — discover, collect, and connect with art that inspires your soul.
          </h1>
        </div>
      </div>
    </div>
  );
};

export default FirstSection;