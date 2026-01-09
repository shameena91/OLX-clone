
import React from 'react'
import baner_img from '../../assets/baner.jpg'
const Banner = () => {
  return (
    
 <div 
 className="mt-3 w-full h-64 sm:h-80 md:h-96 relative bg-white rounded-lg  p-4 sm:p-6 md:p-8 lg:p-10 mx-auto max-w-[1600px]"
 >
  
       <img
        src={baner_img} 
        alt="Banner"
        className="w-full h-full object-cover"
      />
      
      
    </div>
  );
};

export default Banner;
