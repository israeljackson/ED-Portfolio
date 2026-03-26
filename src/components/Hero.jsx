import { useState } from "react";
import ED from "../assets/ED.png"

import BookCall from "./BookCallModal";

function Hero() {

  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleBookButtonClick =() =>{
    setIsModalOpen(true)
   }


  return ( 
    <>
      <div className="grid md:grid-cols-2 sm:grid-cols-1 items-center justify-between gap-20 max-w-6xl mx-auto px-6 py-16 mt-12">
        <div className="space-y-7">
          <h1 className=" text-7xl">Emem Didymus</h1>
          <p className="text-3xl">Brand Identity Designer & Founder, Teba Creative Agency</p>
          <p className="text-xl text-gray-500">I help FMCG and startups look professional and sell more.</p>

          <div className="grid md:grid-cols-2 sm:grid-cols-1 items-center gap-4 font-medium md:w-xl">
            <a
            href="#work"
            className="bg-orange-700 hover:bg-orange-800 text-white px-6 py-3 rounded-lg transition text-center"
          >
            View Portfolio
          </a>
            <button onClick={handleBookButtonClick} className="border-2 p-3 rounded-lg px-6 transition-transform hover:-translate-y-1 hover:bg-blue-950 duration-200 hover:text-white">Book a Call</button>
          </div>
        </div>

        {/* Hero Image */}
        <div className=" flex justify-center">
          <img src={ED} alt="Emem Didymus" className="shadow-2xl w-full h-full max-h-lg max-w-md object-cover rounded-xl "/>
        </div>
      </div>

      <BookCall 
      onOpen={isModalOpen}
      onClose={()=>setIsModalOpen(false)}
      />
      


    
    </>
    
   );
}

export default Hero;