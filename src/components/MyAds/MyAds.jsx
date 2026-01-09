import { useEffect, useState } from "react";
import { fetchFromFireStore, deleteFromFirestore } from "../Firebase/Firebase";
import { UserAuth } from "../Context/Auth";
import { ItemsContext } from "../Context/Item";
import Card from "../../components/Card/Card";
import Navbar from "../../components/Navbar/Navbar";
import Login from "../../components/Modal/Login";
import Sell from "../../components/Modal/Sell";
import { useNavigate } from "react-router-dom";
import Footer from "../Footer/Footer";

const MyAds = () => {

    const navigate = useNavigate();
  const { user, loading } = UserAuth();
  
  const [openModal, setModal] = useState(false);
  const [openModalSell, setModalSell] = useState(false);

  const itemscontext = ItemsContext();
  useEffect(() => {
  if (!loading && !user) {
    navigate("/"); // redirect to home if not logged in
  }
}, [user, loading, navigate]);
  

  useEffect(() => {
    if (loading) return; // wait for Firebase auth
    if (!user?.uid) return; 

    const getMyAds = async () => {
      const myAds = await fetchFromFireStore(user.uid);
      itemscontext?.setItems(myAds);
    };

    getMyAds();
  }, [user, loading]);

  const toggleModal = () => setModal(!openModal);
  const toggleModalSell = () => setModalSell(!openModalSell);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this ad?")) return;

    await deleteFromFirestore(id);
    itemscontext.setItems(itemscontext.items.filter((item) => item.id !== id));
  };

  const handleEdit = (item) => {
    itemscontext.setEditingItem(item);
    toggleModalSell();
  };

  if (loading) {
    return <p className="text-center pt-24">Loading your ads...</p>;
  }

  return (
    <div>
      <Navbar toggleModal={toggleModal} toggleModalSell={toggleModalSell} />
      <Login toggleModal={toggleModal} status={openModal} />

      <Sell
        setItems={itemscontext.setItems}
        toggleModalSell={toggleModalSell}
        status={openModalSell}
      />

      <Card
        items={itemscontext.items}
        onDelete={handleDelete}
        title="My Ads"
        onEdit={handleEdit}
      />
      <Footer/>
    </div>
  );
};

export default MyAds;
