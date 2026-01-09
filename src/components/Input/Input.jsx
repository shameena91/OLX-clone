import React from 'react'

function Input(props) {
    const{setInput,placeholder,value}=props
 return (
  <div className="pt-2 w-full relative">
    <input
     
      type="text"
      id="title"
      value={value}
      placeholder=" " 
       onChange={(event) => setInput(event.target.value)}  // <-- Add this
      className="w-full border-2 border-black rounded-md p-3 pt-4 pb-2 
                 focus:outline- peer"
      required
    />
    <label
      htmlFor="title"
      className="absolute pl-1 pr-1 left-2.5 top-0 bg-white text-sm
                 peer-focus:top-0 peer-focus:text-sm
                 transition-all duration-200
                 peer-placeholder-shown:text-base 
                 peer-placeholder-shown:top-5"
    >
      {placeholder}
    </label>
  </div>
);

  
}

export default Input
