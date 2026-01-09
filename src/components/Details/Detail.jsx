import Navbar from "../Navbar/Navbar"
import { useLocation } from "react-router-dom";
import { useState } from "react";
import {  ItemsContext } from '../Context/Item';
import Login from "../Modal/Login";
import Sell from "../Modal/Sell";
import { UserAuth } from "../Context/Auth";
import Footer from "../../components/Footer/Footer"


const Details = () => {
    const auth=UserAuth()
  const location = useLocation(); 
  const { item } = location.state || {}; 

  const [openModal, setModal] = useState(false);
  const [openModalSell, setModalSell] = useState(false);
  const itemsCtx= ItemsContext();

  const toggleModal = () => setModal(!openModal);
  const toggleModalSell = () =>{ 
    
    if (!auth?.user?.uid) {
      setModal(!openModal);
    return
  }
  setModalSell(!openModalSell);
}

  return (
      <div>
          <Navbar toggleModalSell={toggleModalSell} toggleModal={toggleModal} />
          <Login toggleModal={toggleModal} status={openModal} />

         <div className="max-w-[1200px] mx-auto p-5 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-6">

  {/* Left Column: Image Gallery */}
  <div className="flex flex-col gap-2">
    <div className="w-full h-[400px] bg-gray-100 rounded-lg overflow-hidden flex justify-center items-center  border-2 border-gray-300">
      <img
        src={item?.imageUrl || "https://via.placeholder.com/400"}
        alt={item?.title}
        className="object-contain w-full h-full"
      />
    </div>

    {/* Thumbnails */}
    <div className="flex gap-10 mt-30 ">
      {item?.imageGallery?.map((img, idx) => (
        <div key={idx} className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex justify-center items-center">
          <img src={img} alt={`thumb-${idx}`} className="object-contain w-full h-full " />
        </div>
      ))}
    </div>
  </div>

  {/* Right Column: Details */}
  <div className="flex flex-col gap-4">
    <div className=" border-2 p-4 border-gray-300">
      <p className="text-3xl font-bold text-[#002f34]">₹ {item?.price}</p>
      <p className="text-lg font-semibold mt-1 text-gray-700">{item?.title}</p>
      <p className="text-sm text-gray-500 mt-1">{item?.category}</p>
      <p className="text-sm text-gray-500 mt-1">
        {item?.location || "Unknown"} •{" "}
        {item?.createdAt
          ? new Date(item.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
          : "Today"}
      </p>

      {/* Description */}
      <h3 className="text-lg font-semibold mt-5 mb-2">Description</h3>
      <p className="text-gray-700">{item?.description}</p>
    </div>

    {/* Seller Info */}
    <div className="p-4 border-2 border-gray-300">
      <p className="text-gray-00 font-semibold">PostedBy <span style={{fontWeight:'600', color:'',fontSize:"20px"}}>{item?.userName}</span> </p>
     
    </div>
  </div>
</div>


          <Sell setItems={(itemsCtx ).setItems} toggleModal={toggleModalSell} status={openModalSell} />
          <Footer/>
      </div>
  );
};

export default Details