import React, { useState } from "react";
import logo from "../../assets/logo1.svg";
import search from "../../assets/search1.svg";
import search1 from "../../assets/search.svg";
import arrow from "../../assets/arrow-down.svg";
import heart from "../../assets/heart1.svg"
import addButton from'../../assets/addButton.png'
import Login from '../Modal/Login'
import { useAuthState } from 'react-firebase-hooks/auth'
import { auth } from "../Firebase/Firebase";
import { Link } from "react-router-dom";


function Navbar(props) {
  const[user]=useAuthState(auth)
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  
  const {toggleModal,toggleModalSell}=props
    const [isLoginOpen, setIsLoginOpen] = useState(false);
  return (
    <div>
               <nav className="fixed z-50 w-full  p-2 pl-3 pr-3 shadow-md bg-slate-100 border-b-4 border-solid border-b-white">

      <div className="max-w-full px-4 py-3">
        <div className="flex items-center gap-3 sm:gap-4">
          
          {/* Logo */}
          <Link to={'/'}> 
          <div className="shrink-0">
            <img src={logo} alt="Logo" className="w-10 sm:w-12" />
          </div>
</Link>
          {/* Location Dropdown */}
          <div className="relative ">
            <button className="flex items-center justify-between p-3 border-solid border-3  border-gray-800 rounded-sm bg-white text-sm font-semibold text-gray-800 w-40 sm:w-48 hover:bg-gray-50">
              <div className="flex items-center gap-1">
                <img src={search} alt="Search" className="w-4 h-4" />
                <span className="text-xs sm:text-sm ">India</span>
              </div>
              <img src={arrow} alt="Arrow" className="w-4 h-4" />
            </button>
          </div>

          {/* Search Bar */}
         <div className="flex-1">
            <div className="relative w-full">
              <input
                type="text"
                placeholder='Search "Bikes"'
                
                className='w-full p-3 border-black border-solid border-3 rounded-sm placeholder:text-ellipsis focus:outline-none focus:border-teal-300'
                // className="w-full px-4 py-2 pr-12 border border-black  rounded-sm text-sm focus:outline-none focus:ring-1 focus:ring-gray-800 bg-white"
              />
              {/* Search Button Inside */}
              <button className="absolute right-0 top-0 bottom-0 bg-black text-white px-4 rounded-r-sm hover:bg-gray-900">
                <img src={search1} alt="Search Button" className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2 sm:gap-3 ">
            
            {/* Language Selector */}
            <div className="relative hidden lg:flex">
              <button className="flex items-center gap-1 text-xs sm:text-sm font-semibold text-gray-800 hover:text-blue-600">
                <p  className="font-bold mr-3" >ENGLISH</p>
                <img src={arrow} alt="Language" className="w-5 h-6 " />
              </button>
            </div>

            {/* Wishlist */}
            <button className="p-2 text-black-900 hover:text-red-600 rounded-sm hover:bg-gray-100 hidden sm:block">
              <img src={heart} alt="Wishlist"  className="w-7  h-7 " />
            </button>

            {/* User Avatar */}

           {/* User Avatar / Username */}
{!user ? (
  <p
    className='font-bold text-xl underline ml-5 cursor-pointer'
    style={{ color: '#002f34' }}
    onClick={toggleModal}
  >
    Login
  </p>
) : (
  <div className='relative  ml-5'>
    {/* Username button */}
    <button
      onClick={() => setDropdownOpen(!isDropdownOpen)}
      className='font-bold text-[#002f34] cursor-pointer'
    >
      {user.displayName?.split(' ')[0]} ▼
    </button>

    {/* Dropdown menu */}
    {isDropdownOpen && (
   <div className='absolute right-0 top-full mt-1 w-32 bg-white border border-gray-300 rounded-md shadow-lg z-100'>

        <button
          onClick={() => {
            auth.signOut(); // Firebase logout
            setDropdownOpen(false);
          }}
          className='w-full text-left px-4 py-2 hover:bg-gray-100 cursor-pointer'
        >
          Logout
        </button>
        <Link to={'/myads'}>
        
        <p  className='w-full text-left px-4 py-2 hover:bg-gray-100 cursor-pointer'>
         My ADS
        </p>
        </Link>
      </div>
    )}
  </div>
)}

      
            
       

            {/* Sell Button */}
            <div>
             <img src={addButton} className='w-24 mx-1 sm:ml-5 sm:mr-5 shadow-md rounded-full cursor-pointer' alt="" 
             onClick={toggleModalSell} />  
            
           </div>
          </div>
           
        </div>
              <Login show={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
               
      </div>
    </nav>
<div className="w-full pt-25 bg-white shadow-md">
  <div className="flex justify-center items-center p-2 sm:px-10 overflow-hidden">
    

    <button className="flex items-center gap-1 font-semibold uppercase text-gray-800 hover:text-blue-600 shrink-0 mr-4">
      All categories
      <img className="w-4" src={arrow} alt="arrow" />
    </button>

 
    <div className="flex gap-4 sm:gap-6 min-w-0">
      <ul className="flex gap-4 sm:gap-6 min-w-0 justify-center">
        <li className="truncate hover:text-blue-600 cursor-pointer">Cars</li>
        <li className="truncate hover:text-blue-600 cursor-pointer">Motorcycles</li>
        <li className="truncate hover:text-blue-600 cursor-pointer">Mobile Phones</li>
        <li className="truncate hover:text-blue-600 cursor-pointer">Houses & Apartments</li>
        <li className="truncate hover:text-blue-600 cursor-pointer">Scooter</li>
        <li className="truncate hover:text-blue-600 cursor-pointer">Commercial & Other Vehicles</li>
        <li className="truncate hover:text-blue-600 cursor-pointer">For Rent: Houses & Apartments</li>
      </ul>
    </div>
    
  </div>
</div>





    </div>
    
  );
}

export default Navbar;