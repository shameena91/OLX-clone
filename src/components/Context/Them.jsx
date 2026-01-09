import { createContext, useContext, useState } from "react";

const Cntx=createContext(null)

export const ThemeCntxt=()=>useContext(Cntx)

export const ThemeContxtProvider=({children})=>{
    const [theme,setTheme]=useState("light")

    return(
        <>
        <Cntx.Provider value={{theme,setTheme}}>
{children}
        </Cntx.Provider>
        </>
    )


}





