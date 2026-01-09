import React from 'react'
import { Link } from 'react-router-dom'
import Favorite from '../../assets/favorite.svg'

const Card = ({ items, title, onEdit, onDelete ,handleTheme,theme}) => {
  return (
    <div className="bg-gray-50">
        <div className={`p-5 sm:px-10 md:px-20 lg:px-32 min-h-screen ${
    theme === "dark" ? "bg-black" : "bg-white"
  } mx-auto mt-2 max-w-[1600px]`}
>

        <h1 className="text-2xl font-semibold" style={{ color: "#002f34" }}>
          {title} 
        </h1>
        {/* <button onClick={handleTheme} style={{
  backgroundColor: theme === "white" ? "black" : "white"
}}
> Toggle Theme</button> */}

        <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 pt-5">

          {items.map((item) => (
            <div
              key={item.id}
              className="border border-gray-300 rounded-md bg-white hover:shadow-lg transition-shadow duration-200"
            >

              {/* --- CARD CLICK AREA ONLY --- */}
              <Link
                to="/details"
                state={{ item }}
                className="block"
              >

                {/* Image */}
                <div className="relative w-full bg-gray-100 h-48 flex justify-center items-center overflow-hidden">
                  <img
                    src={item.imageUrl || "https://via.placeholder.com/300"}
                    alt={item.title}
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute top-2 right-2 bg-white p-2 rounded-full shadow cursor-pointer">
                    <img className="w-5" src={Favorite} alt="" />
                  </div>
                </div>

                {/* Details */}
                <div className="p-3">
                  <h2 className="text-lg font-bold" style={{ color: "#002f34" }}>
                    ₹ {item.price}
                  </h2>

                  <p className="text-sm text-gray-800 mt-1 truncate">
                    {item.title}
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    {item.category}
                  </p>

                  <div className="text-xs text-gray-500 mt-2 flex justify-between">
                    {/* <span>{item.location || "Unknown"}</span> */}
                    <span>
                      {item.createdAt
                        ? new Date(item.createdAt).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })
                        : "Today"}
                    </span>
                  </div>
                </div>

              </Link>

              {/* --- EDIT & DELETE BUTTONS (Not inside Link) --- */}
              {title === "My Ads" && (
                <div className="flex gap-2 mt-2 px-3 pb-3">
                  <button
                    onClick={() => onEdit(item)}
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => onDelete(item.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              )}

            </div>
          ))}

        </div>
      </div>
    </div>
  )
}
export default React.memo(Card)
