import React from 'react'
import Navbar from '../components/Navbar'
import { Link } from "react-router-dom";

const ArtistPart = () => {
 return (
  <div>
   <Navbar/>

  
   <div className='flex flex-col justify-center items-center h-[50vh] md:h-[100vh] text-center px-4'>
    <p style={{fontFamily:"Antic Didone", fontWeight:"bold"}} className='text-4xl md:text-6xl lg:text-[80px]'>WE SELL</p>
    <h1 style={{fontFamily:"Playfair Display", fontWeight:"bold"}} className='text-5xl md:text-7xl lg:text-[100px] leading-tight'>WORLD'S MOST</h1>
    <h1 style={{fontFamily:"Playfair Display", fontWeight:"bold"}} className='text-5xl md:text-7xl lg:text-[100px] leading-tight'>FAMOUS ART</h1>
    <p style={{fontFamily:"Italiana", fontWeight:"bold"}} className='text-2xl md:text-4xl lg:text-[50px] mt-4'>This page will show you their histories</p>
   </div>

  
   <div className='flex flex-col lg:flex-row justify-center items-center h-auto py-10 lg:py-20 gap-10 md:gap-20 px-4'>

    <div className='flex flex-col items-center lg:items-start text-center lg:text-left'>
      <img 
                className='w-full max-w-xs md:max-w-sm lg:w-[400px] h-auto object-cover' 
                src="https://art-vangogh.com/wp-content/uploads/2022/10/Vincent-van-Gogh-1866-843x1024.jpeg" 
                alt="Vincent Van Gogh Portrait"
            />
      <h1 style={{fontFamily:"Italianno", fontWeight:"bold"}} className='text-4xl md:text-5xl mt-4'>Vincent Van Gogh</h1>
      <p style={{fontFamily:"Antic Didone" }} className='w-full max-w-xs md:max-w-sm lg:w-[400px] text-lg md:text-xl mt-2'>Vincent van Gogh (1853–1890) was a Dutch painter known for bold colors and emotional brushstrokes. Though unrecognized in his lifetime, his works like Starry Night and Sunflowers made him one of history’s most influential artists.</p>
    </div>

    <div className='flex flex-col items-center lg:items-start text-center lg:text-left mt-10 lg:mt-0'>
      <img 
                className='w-full max-w-lg md:max-w-2xl lg:w-[800px] h-auto object-cover' 
                src="https://smarthistory.org/wp-content/uploads/2021/12/1280px-Vincent_van_Gogh_-_Starry_Night_-_Google_Art_Project.jpeg" 
                alt="Starry Night"
            />
      <h1 style={{fontFamily:"Italianno", fontWeight:"bold"}} className='text-4xl md:text-5xl mt-4'>His Legacy</h1>
      <p style={{fontFamily:"Antic Didone" }} className='w-full max-w-lg md:max-w-2xl lg:w-[800px] text-lg md:text-xl mt-2'>Vincent van Gogh’s legacy lives on as a symbol of passion and perseverance. His unique style paved the way for modern art, inspiring countless artists worldwide. Today, his works are celebrated as masterpieces that continue to move and connect people across generations.</p>
    </div>
   </div>

  
   <div className='flex flex-col lg:flex-row-reverse justify-center items-center h-auto py-10 lg:py-20 gap-10 md:gap-20 px-4'>

    <div className='flex flex-col items-center lg:items-start text-center lg:text-left'>
      <img 
                className='w-full max-w-xs md:max-w-sm lg:w-[300px] h-auto object-cover' 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Claude_Monet_1899_Nadar_crop.jpg/250px-Claude_Monet_1899_Nadar_crop.jpg" 
                alt="Claude Monet Portrait"
            />
      <h1 style={{fontFamily:"Italianno", fontWeight:"bold"}} className='text-4xl md:text-5xl mt-4'>Claude Monet</h1>
      <p style={{fontFamily:"Antic Didone" }} className='w-full max-w-xs md:max-w-sm lg:w-[300px] text-lg md:text-xl mt-2'>Claude Monet (1840–1926) was a French painter and the founder of Impressionism. Known for his fascination with light and nature, his works like Water Lilies and Impression, Sunrise redefined how the world viewed art.</p>
    </div>
    

    <div className='flex flex-col items-center lg:items-start text-center lg:text-left mt-10 lg:mt-0'>
      <img 
                className='w-full max-w-lg md:max-w-2xl lg:w-[800px] h-auto object-cover' 
                src="https://www.kunstloft.com/magazine/wp-content/uploads/2023/07/Bridge-over-a-pond-with-lilies-scaled-1-2000x1931.jpeg" 
                alt="Monet Water Lilies"
            />
      <h1 style={{fontFamily:"Italianno", fontWeight:"bold"}} className='text-4xl md:text-5xl mt-4'>His Legacy</h1>
      <p style={{fontFamily:"Antic Didone" }} className='w-full max-w-lg md:max-w-2xl lg:w-[800px] text-lg md:text-xl mt-2'>Monet’s legacy is his revolutionary vision of capturing fleeting moments of light and color. His work laid the foundation for modern painting and continues to inspire artists and art lovers around the globe.</p>
    </div>
   </div>
      
    
   <div className='flex flex-col justify-center items-center h-auto py-10 md:py-20 px-4'>
    

    <div className='flex flex-wrap justify-center items-center gap-2 md:gap-5'>
      <h1 style={{fontFamily:"Antic Didone"}} className='text-3xl md:text-4xl w-full text-center md:w-auto'>Salvador</h1>
      <img 
                className='w-full max-w-[400px] h-auto object-cover' 
                src="https://russell-collection.com/wp-content/uploads/2025/04/Salvador-Dali.jpg"
                alt="Salvador Dalí Portrait 1"
            />
      <img 
                className='w-full max-w-[400px] h-auto object-cover hidden md:block' /* Hide on small mobile */
                src="https://th-thumbnailer.cdn-si-edu.com/MzGvIqlpNHAuZFbxouFzDfra8KI=/fit-in/1600x0/filters:focal(1259x1069:1260x1070)/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer/98/10/98108c78-5855-4f30-9afe-3929fd4124cd/gala_placidia_esferes.jpg"
                alt="Dalí Artwork 1"
            />
      <img 
                className='w-full max-w-[400px] h-auto object-cover hidden lg:block' /* Hide on tablets and mobile */
                src="https://www.arthistoryproject.com/site/assets/files/20378/salvador-dali-portrait-of-picasso-1947-obelisk-art-history.webp"
                alt="Dalí Artwork 2"
            />
      <h1 style={{fontFamily:"Antic Didone"}} className='text-3xl md:text-4xl w-full text-center md:w-auto'>Dalí</h1>
    </div>
    
 
    <div className='text-center flex flex-col items-center justify-center pt-8'>
      <h1 style={{fontFamily:"Italianno", fontWeight:"bold"}} className='text-5xl md:text-6xl'>His Life</h1>
      <p style={{fontFamily:"Antic Didone" }} className='w-full max-w-xl md:max-w-3xl text-xl md:text-3xl mt-4 px-4'>Salvador Dalí (1904–1989) was a Spanish surrealist master, famous for his dreamlike imagery and eccentric personality. Works like The Persistence of Memory, with its melting clocks, challenged reality and redefined creativity. Dalí’s legacy lives on as a pioneer of Surrealism, inspiring generations to embrace imagination, push boundaries, and see art as limitless.</p>
      <img 
                className='w-full max-w-sm md:max-w-md lg:w-[500px] p-8 md:p-12 rounded-3xl' 
                src="https://sfycdn.speedsize.com/ec0c98df-3a6f-4437-b536-6e7d281e9eee/https://clarendonfineart.com/cdn/shop/products/Image_901dd1ed-e9db-40e9-9b96-a097293e238f.jpg?v=1704076292&width=1000"
                alt="Dalí The Persistence of Memory"
            />
    </div>
   </div>
  </div>
 )
}

export default ArtistPart