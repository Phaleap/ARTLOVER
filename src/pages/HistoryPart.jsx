import React from 'react'
import owner from "../assets/CEO.jpg"
import Navbar from '../components/Navbar'
import { Link } from "react-router-dom";

const HistoryPart = () => {
 return (
  <div>
   <Navbar/>

 
  <div className='h-auto py-10 md:h-[100vh] flex flex-col md:flex-row justify-center items-center px-4 md:px-10'>
   
    
   <div className='p-4 md:p-10 order-2 md:order-1 flex flex-col justify-center items-center md:items-start text-center md:text-left'>
    
    <h1 style={{fontFamily:"Italiana"}} className='text-5xl md:text-7xl lg:text-[80px] mb-4'>WHO ARE WE?</h1>
    
      
    <p style={{fontFamily:"Comfortaa"}} className='w-full max-w-md text-base md:text-lg'>
      This website was created in 2025 by this guy, his name is Minh Peter. He was working on this project for a long time. He personally really likes art even though he is a computer science student.
      He currently studies at AUB. His passion is coding, philosophy, stoicism, dark psychology, and science.
    </p>
    
    <br className='mt-2'></br>
    
   
    <p style={{fontFamily:"Comfortaa"}} className='w-full max-w-md text-base md:text-lg'>
      We sell art because we believe every home, office, and heart deserves a touch of inspiration. Art tells stories, sparks imagination, and connects us to the genius of the world’s greatest creators. At ArtLover, we make it possible for you to own not just a painting, but a piece of passion, history, and beauty that moves you every day. 
    </p>
   </div>
   
   <div className='mt-8 md:mt-0 order-1 md:order-2'>
    <img 
            className='w-full max-w-xs md:max-w-sm lg:w-[500px] h-auto object-cover rounded-lg shadow-xl' 
            src={owner} 
            alt="Minh Peter, CEO of ArtLover"
        />
   </div>
  </div>
  </div>
 )
}

export default HistoryPart