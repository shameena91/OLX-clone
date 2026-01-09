import { createContext, useState } from "react";


export const Themectxt=createContext()

export function Themeprovider({children})
    {
        const[theme,setTheme]=useState("light")

       

     
        
        return(
            <Themectxt.Provider value={{theme,setTheme}}>
                {children}
            </Themectxt.Provider>
        )
    }


