import React, { useState, useEffect} from "react";
import Navbar from "../../components/Navbar/Navbar";
import Login from "../../components/Modal/Login";
import Sell from "../../components/Modal/Sell";
import Card from "../../components/Card/Card";
import { ItemsContext } from "../../components/Context/Item";
import { fetchFromFireStore } from "../../components/Firebase/Firebase";
import Banner from "../../components/Banner/Baner";
import Footer from "../../components/Footer/Footer"

import {ThemeCntxt} from '../../components/Context/Them'
import { UserAuth } from "../../components/Context/Auth";

function Home() {

  const {theme,setTheme}=ThemeCntxt()

  function handleTheme(){
    if(theme==="light"){
      setTheme("dark")
    }
      else{
        setTheme("light")
      }
  }
  

  const auth=UserAuth()
  const [openModal, setModal] = useState(false);
  const [openModalSell, setModalSell] = useState(false);

  const itemscontext = ItemsContext();

  useEffect(() => {
    const getItem = async () => {
      const datas = await fetchFromFireStore();

      console.log("my", datas);

      itemscontext?.setItems(datas);
    };
    getItem();
  }, []);

  useEffect(() => {
    console.log("updatedItem", itemscontext.items);
  }, [itemscontext.items]);

  const toggleModal = () => {
    setModal(!openModal);
  };

  const toggleModalSell = () => {
 if (!auth?.user?.uid) {
      setModal(!openModal);
    return
  }
  setModalSell(!openModalSell);
};
  return (
    <div >
      <Navbar toggleModal={toggleModal} toggleModalSell={toggleModalSell} />
      <Login toggleModal={toggleModal} status={openModal} />
      <Sell
        setItems={itemscontext.setItems}
        toggleModalSell={toggleModalSell}
        status={openModalSell}
      />
       <div className="bg-gray-50">
      <Banner/>
      <Card items={itemscontext.items || [] }  title="Fresh recommendations" handleTheme={handleTheme} theme={theme}/>
      <Footer/>
      </div>
    </div>
  );
}

export default Home;
