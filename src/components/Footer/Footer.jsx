import React from 'react'
import olx2 from '../../assets/olx2.svg'
import carwale from '../../assets/carwale.svg'
import bikewale from '../../assets/bikewale.svg'
import cartrade  from '../../assets/cartrade.svg'
import mobility from '../../assets/mobility.svg'
import cartradetech from '../../assets/cartrade_tech.svg'


import insta from '../../assets/insta.svg'
import fb from '../../assets/fb.svg'
import whatsapp from '../../assets/whats.svg'
import youtube from '../../assets/yotube.svg'
import playstore from '../../assets/playstore_3x.webp'
import appstore from '../../assets/appstore_3x.webp'








const Footer = () => {
  return (
<div className='bg-gray-50'>
    <footer className="bg-gray-100 border-t border-gray-300 ">
      
      {/* Top Section */}
      <div className="max-w-[1600px] mx-auto px-5 sm:px-10 md:px-20 lg:px-32 py-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 text-sm">

        <div>
          <h3 className="font-bold mb-2 text-gray-800">POPULAR LOCATIONS</h3>
          <ul className="space-y-1 text-gray-600">
            <li>Mumbai</li>
            <li>Chennai</li>
            <li>Delhi</li>
            <li>Pune</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-2 text-gray-800">TRENDING LOCATIONS</h3>
          <ul className="space-y-1 text-gray-600">
            <li>Kolkata</li>
            <li>Hyderabad</li>
            <li>Bangalore</li>
            <li>Ahmedabad</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-2 text-gray-800">ABOUT US</h3>
          <ul className="space-y-1 text-gray-600">
            <li>About OLX Group</li>
            <li>Careers</li>
            <li>Contact Us</li>
            <li>Blog</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-2 text-gray-800">OLX</h3>
          <ul className="space-y-1 text-gray-600">
            <li>Help</li>
            <li>Sitemap</li>
            <li>Legal & Privacy</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-2 text-gray-800">FOLLOW US</h3>
          <div className="flex gap-3 mt-3">
            <div >
                <img src={insta} alt="" className="w-8 h-8 bg-gray-300 rounded-full" />
            </div>
            <div >
                <img src={fb} alt="" className="w-8 h-8 bg-gray-300 rounded-full"/>
            </div>
            <div>
                <img src={whatsapp} alt="" className="w-8 h-8 bg-gray-300 rounded-full" />
            </div>
            <div >
                <img src={youtube} alt=""  className="w-8 h-8 bg-gray-300 rounded-full"/>
            </div>
          </div>
          <div className='mt-2 '>
                <img src={playstore} alt="" className='h-12' 
                 />
            </div>
               <div className='mt-2 '>
                <img src={appstore} className='h-12' alt="" />
            </div>


        </div>

      </div>

      {/* Bottom Section */}
    {/* --- Middle Blue Section (Logos Section) --- */}
<div className="bg-[#003A6C] py-8">
  <div className="max-w-[1600px] mx-auto px-5 sm:px-10 md:px-20 lg:px-32">
    
    {/* Logo Row */}
    <div className="flex flex-wrap items-center justify-between gap-6 text-white opacity-90">

      {/* Car Trade Group Logo */}
      <img
        src={cartradetech}
        alt="CarTrade Tech"
        className="h-30 object-contain "
      />

      <div className="border-l border-white h-30"></div>

      {/* OLX Logo */}
      <img
        src={olx2}
        alt="OLX"
        className="h-15 object-contain"
      />

      {/* CarWale */}
      <img
        src={carwale}
        alt="CarWale"
        className="h-15 object-contain"
      />

      {/* BikeWale */}
      <img
        src={bikewale}
        alt="BikeWale"
        className="h-15 object-contain"
      />

      {/* CarTrade */}
      <img
        src={cartrade}
        alt="CarTrade"
        className="h-15 object-contain"
      />

      {/* Mobility Outlook */}
      <img
        src={mobility}
        alt="Mobility Outlook"
        className="h-15 object-contain"
      />

    </div>
  </div>
</div>

{/* --- Bottom Copyright Section --- */}
<div className="bg-[#003A6C] py-4 border-t border-white/20">
  <div className="max-w-[1600px] mx-auto px-5 sm:px-10 md:px-20 lg:px-32 text-xs text-white text-right">
    All rights reserved © 2006-2025 OLX
  </div>
</div>

  </footer>  
  </div>
  );
};

export default Footer;

