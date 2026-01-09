import { collection, getDocs } from "firebase/firestore";
import { createContext, useContext, useEffect, useState } from "react";
import { firestore } from "../Firebase/Firebase";

const Context = createContext(null);
export const ItemsContext = ()=> useContext(Context) 
export  const ItemsContextProvider = ({children})=>{
    const [items,setItems] = useState([]);
      const [editingItem, setEditingItem] = useState(null);

    useEffect(()=>{
        const fetchItemsFromFireStore = async ()=>{

            try {
                const productsCollection = collection(firestore,'Products'); // firestore collection names are case-sensitive
                const productSnapshot = await getDocs(productsCollection)
                const productsList = productSnapshot.docs.map(doc =>({
                    id:doc.id,
                    ...doc.data()
                }))
                setItems(productsList)
                
                
            } catch (error) {
                console.log(error,'error fetching products')
                
            }

        }

        fetchItemsFromFireStore();

    },[]);

    return(
        <>


        <Context.Provider  value={{items, setItems,editingItem,
        setEditingItem, }}>
            {children}
        </Context.Provider>
        
        </>
    )
}