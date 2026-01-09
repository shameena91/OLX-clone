import { addDoc, collection, doc, updateDoc } from "firebase/firestore";
import { Modal, ModalBody } from "flowbite-react";
import { useEffect, useState } from "react";
import close from "../../assets/close.svg";
import fileUpload from "../../assets/fileUpload.svg";
import loading from "../../assets/loading.gif";
import { UserAuth } from "../Context/Auth";
import { ItemsContext } from "../Context/Item";
import { fetchFromFireStore, firestore } from "../Firebase/Firebase";
import Input from "../Input/Input";


function Sell({ toggleModalSell, status, setItems }) {

  const auth = UserAuth();
  const { editingItem, setEditingItem } = ItemsContext();

  const [submitting, setSubmitting] = useState(false);

  // Form states
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [errors, setErrors] = useState({});

  // When editing item → preload fields
  useEffect(() => {
    if (editingItem) {
      setTitle(editingItem.title || "");
      setCategory(editingItem.category || "");
      setPrice(editingItem.price || "");
      setDescription(editingItem.description || "");
      setImage(editingItem.imageUrl || null);
    } else {
    // Add mode → clear values
    setTitle("");
    setPrice("");
    setCategory("")
    setDescription("");
    setImage(null);
  }
  }, [editingItem,status]);

  // Upload image handler
  const handleImageUpload = (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const allowedTypes = [
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
  ];

  if (!allowedTypes.includes(file.type)) {
    setErrors((prev) => ({
      ...prev,
      image: "Only JPG, PNG, and WEBP images are allowed",
    }));
    e.target.value = ""; // reset input
    return;
  }

  setErrors((prev) => ({ ...prev, image: "" }));
  setImage(file);
};


  // Convert file → base64 URL
  const fileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };


  const validateForm = () => {
  const newErrors = {};

  if (!title.trim()) newErrors.title = "Title is required";
  if (!category.trim()) newErrors.category = "Category is required";

  if (!price.trim()) {
    newErrors.price = "Price is required";
  } else if (isNaN(price)) {
    newErrors.price = "Price must be a valid number";
  } else if (Number(price) <= 0) {
    newErrors.price = "Price must be greater than 0";
  }

  if (!description.trim()) newErrors.description = "Description is required";


  if (!editingItem && !image) {
  newErrors.image = "Please upload an image";
} else if (image instanceof File) {
  const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
  if (!allowedTypes.includes(image.type)) {
    newErrors.image = "Only JPG, PNG, WEBP images are allowed";
  }
}

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};


  const handleSubmit = async (e) => {
    e.preventDefault();
      if (!validateForm()) {
    return; // stop submit if validation failed
  }

    if (!auth?.user?.uid) {
      alert("User not authenticated");
    
      return;
    }


    setSubmitting(true);

    let imageUrl = editingItem?.imageUrl || "";

    
    if (image && typeof image !== "string") {
      imageUrl = await fileToBase64(image);
    }

    if (editingItem) {
      
      await updateDoc(doc(firestore, "Products", editingItem.id), {
        title,
        category,
        price,
        description,
        imageUrl,
      });

      setEditingItem(null);
    } else {
    

      await addDoc(collection(firestore, "Products"), {
        title,
        category,
        price,
        description,
        imageUrl,
        userId: auth.user.uid,
        userName: auth.user.displayName || "Anonymous",
        createdAt: new Date().toString(),
      });
    }

    // Refresh list
    const data = await fetchFromFireStore();
    setItems(data);

    // Close modal
    toggleModalSell();
    setSubmitting(false);

    // Reset image
    setImage(null);
  };

  return (
    <Modal
      theme={{
        content: {
          base: "relative w-full p-4 md:h-auto",
          inner:
            "relative flex max-h-[90dvh] flex-col rounded-lg bg-white shadow dark:bg-gray-700",
        },
      }}
      onClick={toggleModalSell}
      show={status}
      position="center"
      size="md"
      popup
    >
      <ModalBody
        onClick={(e) => e.stopPropagation()}
        className="bg-white h-96 p-0 rounded-md overflow-y-scroll [&::-webkit-scrollbar]:hidden"
      >
        {/* Close Button */}
        <img
          src={close}
          onClick={() => {
            toggleModalSell();
            setImage(null);
            setEditingItem(null);
          }}
          className="w-6 absolute top-6 right-8 cursor-pointer"
        />

        <div className="p-6 pl-8 pr-8 pb-8">
          <p className="font-bold text-lg mb-3">
            {editingItem ? "Edit Item" : "Sell Item"}
          </p>

          <form onSubmit={handleSubmit}>
            <Input setInput={setTitle} placeholder="Title" value={title} />
            <Input
              setInput={setCategory}
              placeholder="Category"
              value={category}
            />
            <Input setInput={setPrice} placeholder="Price" value={price} />
            {errors.price && <p className="text-red-500 text-sm">{errors.price}</p>}
            <Input
              setInput={setDescription}
              placeholder="Description"
              value={description}
            />

            {/* Image Upload Section */}
<div className="pt-2 w-full relative">

  {image ? (
    <div className="relative h-40 sm:h-60 w-full flex justify-center border-2 border-black border-solid rounded-md overflow-hidden">

      {/* Convert File → preview URL or use existing URL */}
      <img
        className="object-contain"
        src={image instanceof File ? URL.createObjectURL(image) : image}
        alt=""
      />

      {/* Hidden file input */}
      <input
        id="edit-image-input"
        type="file"
        className="hidden"
        onChange={handleImageUpload}
      />

      {/* Change button */}
      <button
        type="button"
        className="absolute bottom-2 right-2 bg-black text-white text-xs px-2 py-1 rounded z-40"
        onClick={() => document.getElementById("edit-image-input").click()}
      >
        Change Image
      </button>

    </div>
  ) : (
    <div className="relative h-40 sm:h-60 w-full border-2 border-black border-solid rounded-md">

      <input
        onChange={handleImageUpload}
        type="file"
        className="absolute inset-0 h-full w-full opacity-0 cursor-pointer z-30"
        required
      />

      <div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] flex flex-col items-center">
        <img src={fileUpload} width="30px" alt="" />
        <p className="text-center text-sm pt-2">Click to upload images</p>
        <p className="text-center text-sm pt-2">SVG, PNG, JPG</p>
      </div>

    </div>
  )}
</div>
{errors.image && (
  <p className="text-red-500 text-sm mt-2">{errors.image}</p>
)}



            {/* Submit Button */}
            {submitting ? (
              <div className="w-full flex justify-center pt-4 pb-2">
                <img src={loading} className="w-32 object-cover" />
              </div>
            ) : (
              <button
                className="w-full mt-4 p-3 rounded-lg text-white"
                style={{ backgroundColor: "#002f34" }}
              >
                {editingItem ? "Update Item" : "Sell Item"}
              </button>
            )}
          </form>
        </div>
      </ModalBody>
    </Modal>
  );
}

export default Sell;
