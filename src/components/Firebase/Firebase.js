
import { initializeApp } from "firebase/app";
import {getAuth } from 'firebase/auth'
import { GoogleAuthProvider } from "firebase/auth";
import {getStorage} from "firebase/storage"
import { getFirestore ,collection, getDocs,deleteDoc,doc} from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyDAjrthAEaAKjlP3x-FkMqpzCZ_vaMUPok",
  authDomain: "olx-clone-34439.firebaseapp.com",
  projectId: "olx-clone-34439",
  storageBucket: "olx-clone-34439.firebasestorage.app",
  messagingSenderId: "937296367172",
  appId: "1:937296367172:web:b4571e4592d5a35ebdb611"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth=getAuth(app)
const provider=new GoogleAuthProvider()
const storage=getStorage(app)
const firestore=getFirestore(app)

const fetchFromFireStore=async()=>{
    try {
        const productsCollection=collection(firestore,'Products')
        const productSnapshot=await getDocs(productsCollection)
        const productList=productSnapshot.docs.map(doc=>({
            id:doc.id,
            ...doc.data()
        }))
        console.log("Fetchted products from fireStore",productList)
        return productList

    } catch (error) {
       console.error('Errr ',error)
       return[] 
    }

    
}
const deleteFromFirestore = async (id) => {
  try {
    await deleteDoc(doc(firestore, "Products", id));
    console.log(`Deleted product with ID: ${id}`);
  } catch (error) {
    console.error("Delete failed:", error);
  }
};
export{
    auth,
    provider,
    storage,
    firestore,
    fetchFromFireStore,
    deleteFromFirestore 
}
