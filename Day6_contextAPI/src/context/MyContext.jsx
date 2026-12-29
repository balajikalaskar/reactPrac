import { createContext } from "react";
import { useState } from "react";

export const Mystore = createContext();

export const ContextProvider = ({children})=>{

    const [first, setfirst] = useState("i am from the my context file!")
    return <Mystore.Provider value={first}> {children} </Mystore.Provider>
}