import React from 'react'
import Navbar from '../components/Navbar'
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Van = [
 {
  id: 1,
  name: "Vicent Vangogh",
  image: "https://www.vangoghmuseum.nl/assets/8dcc0e42-7f19-491f-87c1-ebce180ab1cb?w=400&c=f0e373fba8a4d5d45d827b942034eec10254f7e9ba6dbc700cd9eb8c81bc41d6",
  history:"A glowing harvest scene at dusk, with workers bending over in a golden field near a river under a pale moonlight. Trees and distant farmhouses line the horizon, with rich, vivid brushstrokes capturing the warmth of late summer and the fleeting light of evening",
  price: "$2 million"
 },
 {
  id: 2,
  name: "Vicent Vangogh",
  image: "https://www.usatoday.com/gcdn/-mm-/6eaa6c711b0d6436f36d272a8375c423ead7faac/c=0-213-2997-1906/local/-/media/2015/11/05/USATODAY/USATODAY/635823344003130570-AP-FALL-AUCTIONS-SOTHEBYS-77305582.JPG?width=660&height=373&fit=crop&format=pjpg&auto=webp",
  history:"The painting belongs to Twombly's renowned (Blackboard) series, created between 1966 and 1971. Twombly painted these works in New York, using oil-based house paint and wax crayon on a gray canvas to mimic the appearance of chalk on a blackboard.",
  price: "$5 million"
 },
 {
  id: 3,
  name: "Vicent Vangogh",
  image: "https://assets.newsweek.com/wp-content/uploads/2025/08/1566742-van-gogh-painting-peasant-woman.jpg?w=1600&quality=75&webp=1",
  history:"It is one of the many character studies Van Gogh painted in Nuenen, Netherlands, around 1885, as preparatory work for his first major painting, The Potato Eaters.",
  price: "$5 million"
 }
]
const Sal = [
 {
  id: 4,
  name: "Salvador Dali",
  image: "https://cdn.sanity.io/images/dqllnil6/production/191380db8dc7fb5f352dcce763ee40c0db1c64a9-800x587.jpg?w=3840&q=60&auto=format",
  history:"Portrait de Paul Éluard” (1929) by Salvador Dalí is a surrealist oil painting that captures the French poet Paul Éluard through dreamlike symbolism and emotional depth. Created during Dalí’s early Surrealist period, it marks the moment he met Gala, Éluard’s wife, who later became his muse. The painting blends reality and imagination, reflecting Dalí’s fascination with psychology, love, and the subconscious.",
  price: "$21.5 million"

 },
 {
  id: 5,
  name: "Salvador Dali",
  image: "https://cdn.sanity.io/images/dqllnil6/production/493e0cd2924b669c20767eaf43dc96550fc6945b-600x802.jpg?w=3840&q=60&auto=format",
  history:"The image of The Angelus was taken directly from Millet’s painting of the same name. Depicting two peasants, heads bowed in prayer, this was a popular 19th century religious subject.",
  price: "$21.5 million"

 },
 {
  id: 6,
  name: "Salvador Dali",
  image: "https://sothebys-brightspot-migration.s3.amazonaws.com/bb/47/9d/b17c2c2301dd04f444ef522eb712b082302f8f9152688ac39955477eb1/209l13006-6z4v8.jpg",
  history:"This later painting is one of Dali’s more celebratory, theatrical works, depicting two disembodied musicians - a cellist and a pianist - set against a draped red curtain. Closer inspection reveals the cello to be the back of a human torso and we quickly realise that the pianist figure has no torso of her own, quickly reminding us that Dali’s Surreal, absurdist touch is still present.",
  price: "$10 million"

 }
]
const Monet = [
 {
  id: 6,
  name: "Claude Monet",
  image: "https://upload.wikimedia.org/wikipedia/commons/6/68/Claude_Monet_-_Stacks_of_Wheat_%28End_of_Summer%29_-_1985.1103_-_Art_Institute_of_Chicago.jpg",
  history:"This painting is part of Monet’s famous Haystacks series, where he painted the same stacks of harvested wheat in different lighting and seasons to study the changing effects of light and color. It was created near his home in Giverny, France.",
  price: "$110.7 million"
 },
 {
  id: 7,
  name: "Claude Monet",
  image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Claude_Monet_-_Nympheas_en_fleur.jpg/1200px-Claude_Monet_-_Nympheas_en_fleur.jpg",
  history:"This piece is part of Monet’s Water Lilies series, inspired by the flower pond in his garden at Giverny. He spent the last three decades of his life painting the pond’s reflections, exploring how light and water interact.",
  price: "$84.7 million"
 },
 {
  id: 8,
  name: "Claude Monet",
  image: "https://upload.wikimedia.org/wikipedia/commons/f/fd/Le_bassin_aux_nymph%C3%A9as_-_Claude_Monet.jpg",
  history:"Another masterpiece from the Water Lilies series, this painting depicts a serene pond with lilies floating on the surface. Monet focused on capturing peace and reflection during his later years, especially after losing much of his eyesight.",
  price: "$80.4 million"
 }
]
const Other = [
 {
  id: 9,
  name: "Diego Velázquez",
  image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Las_Meninas%2C_by_Diego_Vel%C3%A1zquez%2C_from_Prado_in_Google_Earth.jpg/1043px-Las_Meninas%2C_by_Diego_Vel%C3%A1zquez%2C_from_Prado_in_Google_Earth.jpg",
  history: "On the other end of the society spectrum is “Peasant family in an interior” by Louis Le Nain. Nine members of a peasant family are shown grouped by the fire. Some of them are sitting around a little table, looking outwards at the viewer as if he has disturbed them in their routine.",
  price: "$10 million"
 },
 {
  id: 10,
  name: "Jacques-Louis David",
  image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/David-Oath_of_the_Horatii-1784.jpg/500px-David-Oath_of_the_Horatii-1784.jpg",
  history: "Oath of the Horatii is one of the most famous works of the Neoclassical movement. Painted by Jacques-Louis David in 1784, it depicts a dramatic scene from Roman legend: three brothers (the Horatii) swear an oath to defend Rome, while their distressed sisters and mother look on. The painting emphasizes duty, honor, and sacrifice over personal emotion, reflecting Enlightenment ideals of civic virtue.",
  price: "$20 million"
 },
 {
  id: 11,
  name: "Ilya Repin",
  image: "https://artart-uploads.s3.amazonaws.com/2019/02/%D0%BA%D0%BE%D1%80%D0%BE%D0%BB%D1%8C-%D0%B1%D0%BE%D0%B1%D0%BE%D0%B2%D1%8B%D0%B8%CC%86-1.webp",
  history: "(Король Бобовий) is a satirical piece that humorously critiques the extravagance and absurdity of aristocratic life. The title, which translates to (The Bean King) suggests a mockery of the self-importance often associated with nobility. Repin's use of exaggerated features and dramatic expressions emphasizes the ridicule of the subject, inviting viewers to reflect on the social dynamics of his time.",
  price: "$10 million"
 }
]


const Shop = () => {
    const { addToCart } = useContext(CartContext);
    
    const getResponsiveFontSize = (baseSize, mobileSize) => {
        return {
            '@media (max-width: 768px)': {
                fontSize: mobileSize,
            },
            fontSize: baseSize,
        };
    };

    return (
        <div>
            <Navbar/>

            
            <div className='h-auto md:h-[80vh] flex flex-col md:flex-row justify-between items-center px-4 md:px-10 py-8'>
                <div className="order-2 md:order-1 flex flex-col justify-center items-center md:items-start text-center md:text-left">
                    
                    <h1 
                        className='pl-0 md:pl-10 text-4xl md:text-[70px] leading-tight md:leading-snug w-full md:w-[700px]' 
                        style={{fontFamily:"Playfair Display"}}
                    >
                        WE SELL WORLD'S MOST FAMOUS ART
                    </h1>
                   
                    <p 
                        style={{fontFamily:"Comfortaa", fontWeight:"bold"}} 
                        className='w-full max-w-sm md:w-[400px] p-4 md:p-10 text-sm md:text-base'
                    >
                        Discover the world’s most celebrated masterpieces at our shop — featuring timeless works by Vincent van Gogh, Claude Monet, Salvador Dalí, and many other legendary artists who shaped the history of art.
                    </p>
                </div>
                
               
                <div className="order-1 md:order-2 w-full max-w-sm md:max-w-md lg:max-w-lg mb-8 md:mb-0">
                    <img 
                        src="https://wallup.net/wp-content/uploads/2018/03/17/542234-Alexandre_Cabanel-classic_art-oil_painting-748x482.jpg" 
                        alt="Classic Art" 
                        className='w-full h-auto object-cover rounded-lg'
                    />
                </div>
                
              
                <div className="order-3 hidden lg:block">
                    <h1 style={{fontFamily:"Italiana", fontSize:"100px", padding:"10px"}}>ARTLOVER</h1>
                </div>
            </div>

            <div style={{height:"auto"}}>
                
               
                <div className='w-full p-4 md:p-8 border-t border-b border-black'>
                    <h1 style={{fontFamily:"Italianno", fontWeight:"bold"}} className='text-4xl md:text-5xl'>Vincent Van Gogh</h1>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4 md:p-10">
                    {Van.map((item) =>(
                        <div key={item.id} className="border rounded-2xl p-4 shadow-md hover:scale-105 transition-transform duration-300">
                            <img src={item.image} className="w-full h-64 md:h-[300px] object-cover rounded-xl" alt={item.name} />
                            <h2 className="text-xl md:text-2xl font-bold mt-3" style={{ fontFamily: "Playfair Display" }}>{item.name}</h2>
                            <p className="mt-2 text-xs md:text-sm line-clamp-4" style={{ fontFamily: "Comfortaa" }}>{item.history}</p>
                            <p className="mt-4 font-semibold text-lg text-gray-700">{item.price}</p>
                            <br/>
                            <button
                                onClick={() => addToCart(item)}
                                className="w-full px-8 py-3 bg-gray-600 rounded-2xl text-white hover:bg-gray-700 transition"
                            >
                                ADD TO CART
                            </button>
                        </div>
                    ))}
                </div>

                
                <div className='w-full p-4 md:p-8 border-t border-b border-black'>
                    <h1 style={{fontFamily:"Italianno", fontWeight:"bold"}} className='text-4xl md:text-5xl'>Salvador Dali</h1>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4 md:p-10">
                    {Sal.map((item) =>(
                        <div key={item.id} className="border rounded-2xl p-4 shadow-md hover:scale-105 transition-transform duration-300">
                            <img src={item.image} className="w-full h-64 md:h-[300px] object-cover rounded-xl" alt={item.name} />
                            <h2 className="text-xl md:text-2xl font-bold mt-3" style={{ fontFamily: "Playfair Display" }}>{item.name}</h2>
                            <p className="mt-2 text-xs md:text-sm line-clamp-4" style={{ fontFamily: "Comfortaa" }}>{item.history}</p>
                            <p className="mt-4 font-semibold text-lg text-gray-700">{item.price}</p>
                            <br/>
                            <button
                                onClick={() => addToCart(item)}
                                className="w-full px-8 py-3 bg-gray-600 rounded-2xl text-white hover:bg-gray-700 transition"
                            >
                                ADD TO CART
                            </button>
                        </div>
                    ))}
                </div>

                
                <div className='w-full p-4 md:p-8 border-t border-b border-black'>
                    <h1 style={{fontFamily:"Italianno", fontWeight:"bold"}} className='text-4xl md:text-5xl'>Claude Monet</h1>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4 md:p-10">
                    {Monet.map((item) =>(
                        <div key={item.id} className="border rounded-2xl p-4 shadow-md hover:scale-105 transition-transform duration-300">
                            <img src={item.image} className="w-full h-64 md:h-[300px] object-cover rounded-xl" alt={item.name} />
                            <h2 className="text-xl md:text-2xl font-bold mt-3" style={{ fontFamily: "Playfair Display" }}>{item.name}</h2>
                            <p className="mt-2 text-xs md:text-sm line-clamp-4" style={{ fontFamily: "Comfortaa" }}>{item.history}</p>
                            <p className="mt-4 font-semibold text-lg text-gray-700">{item.price}</p>
                            <br/>
                            <button
                                onClick={() => addToCart(item)}
                                className="w-full px-8 py-3 bg-gray-600 rounded-2xl text-white hover:bg-gray-700 transition"
                            >
                                ADD TO CART
                            </button>
                        </div>
                    ))}
                </div>

                
                <div className='w-full p-4 md:p-8 border-t border-b border-black'>
                    <h1 style={{fontFamily:"Italianno", fontWeight:"bold"}} className='text-4xl md:text-5xl'>Other Artist</h1>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4 md:p-10">
                    {Other.map((item) =>(
                        <div key={item.id} className="border rounded-2xl p-4 shadow-md hover:scale-105 transition-transform duration-300">
                            <img src={item.image} className="w-full h-64 md:h-[300px] object-cover rounded-xl" alt={item.name} />
                            <h2 className="text-xl md:text-2xl font-bold mt-3" style={{ fontFamily: "Playfair Display" }}>{item.name}</h2>
                            <p className="mt-2 text-xs md:text-sm line-clamp-4" style={{ fontFamily: "Comfortaa" }}>{item.history}</p>
                            <p className="mt-4 font-semibold text-lg text-gray-700">{item.price}</p>
                            <br/>
                            <button
                                onClick={() => addToCart(item)}
                                className="w-full px-8 py-3 bg-gray-600 rounded-2xl text-white hover:bg-gray-700 transition"
                            >
                                ADD TO CART
                            </button>
                        </div>
                    ))}
                </div>
            </div>

           
            <div className='h-auto py-10 flex items-center justify-center'>
                <div className='flex flex-col w-full'>
                   
                    <div className='text-center w-full max-w-4xl mx-auto px-4'>
                        <h1 
                            style={{fontFamily:"Italiana", lineHeight:"1.5"}} 
                            className='text-2xl md:text-5xl py-8 md:py-20'
                        >
                            Art is more than color on canvas—it’s emotion frozen in time. Every brushstroke carries a story, every shade reveals a heartbeat. For those who love art, a painting is a quiet companion that speaks without words. It reminds us how beauty can exist in silence, how creativity connects us beyond language, and how one image can make us feel deeply human.
                        </h1>
                    </div>
                    
                    
                    <div className='flex flex-col lg:flex-row justify-center gap-4 lg:gap-5 px-4'>
                        <img 
                            className='w-full max-w-sm lg:w-[450px] h-auto object-cover mx-auto' 
                            src="https://www.christies.com/-/media/images/features/articles/2018/03/28/live-like-a-rockefeller-claude-monets-nympheas-en-fleur/rockerfeller_monet_rebecca_wei-b.jpg?h=550&iar=0&w=880&rev=0a7dff8c7ac84b15881b351ab375010d&hash=1e14c199834603ab8735dcaa12ce1ec449d903bc"
                            alt="Monet Nympheas"
                        />
                        <img 
                            className='w-full max-w-sm lg:w-[450px] h-auto object-cover mx-auto' 
                            src="https://ca-times.brightspotcdn.com/dims4/default/a99eb47/2147483647/strip/true/crop/2048x1152+0+0/resize/1200x675!/quality/75/?url=https%3A%2F%2Fcalifornia-times-brightspot.s3.amazonaws.com%2F9c%2Ff7%2Fab536e200255e1e1a96c016210be%2Fla-1557926635-coywhobc2a-snap-image"
                            alt="Art gallery"
                        />
                        <img 
                            className='w-full max-w-sm lg:w-[450px] h-auto object-cover mx-auto' 
                            src="https://i.guim.co.uk/img/media/0166f75886fb8abf7db1d444f0d467d4bc41c999/0_0_5000_3334/master/5000.jpg?width=445&dpr=1&s=none&crop=none"
                            alt="Art museum"
                        />
                    </div>
                    
                   
                    <div className='text-center w-full max-w-4xl mx-auto px-4'>
                        <h1 
                            style={{fontFamily:"Italiana",lineHeight:"1.5"}} 
                            className='text-2xl md:text-5xl py-8 md:py-20'
                        >
                            Art transforms a house into a reflection of your soul. A simple wall becomes alive—with stories, colors, and emotion. When you decorate with paintings, you’re not just filling space; you’re creating atmosphere. Whether it’s Monet’s calm waters or a burst of modern color, art adds warmth, inspiration, and a personal touch that no furniture ever could.
                        </h1>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Shop