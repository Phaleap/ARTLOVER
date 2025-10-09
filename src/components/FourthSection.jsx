import React from 'react'
import "./FourthSection.css";

const FourthSection = () => {
  return (
    <div className='min-h-screen flex justify-center items-center bg-[#F5F5DC]'>
      <div className='flex flex-col justify-center items-center text-center px-5'>
        <h1 style={{ fontFamily: "Italianno", fontSize: "80px", paddingBottom: "40px" }}>That's Why</h1>
        
        <div className='flex flex-col md:flex-row justify-center items-center gap-10 md:gap-20'>
          <div className='container'>
            <img className='w-[250px] md:w-[400px] rounded-xl' src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Vincent_van_Gogh_-_Self-Portrait_-_Google_Art_Project_%28454045%29.jpg/250px-Vincent_van_Gogh_-_Self-Portrait_-_Google_Art_Project_%28454045%29.jpg" />
            <p>Vincent van Gogh</p>
          </div>
          <div className='container'>
            <img className='w-[250px] md:w-[400px] rounded-xl' src="https://claudemonetgallery.org/media/b/a/base_8112740.jpg" />
            <p>Claude Monet</p>
          </div>
          <div className='container'>
            <img className='w-[250px] md:w-[400px] rounded-xl' src="https://hips.hearstapps.com/hmg-prod/images/salvador-dali-gettyimages-2695565.jpg" />
            <p>Salvador Dalí</p>
          </div>
        </div>

        <p className='font-[Comfortaa] text-center text-[25px] md:text-[24px] lg:text-[30px] w-[90%] md:w-[80%] pt-10'>
          Art isn’t just decoration – it’s inspiration, history, and emotion on canvas. From Da Vinci’s genius to Van Gogh’s passion and Picasso’s bold vision, we bring you masterpieces that let you own a piece of timeless beauty.
        </p>
      </div>
    </div>
  )
}

export default FourthSection
