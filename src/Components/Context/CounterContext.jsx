import { createContext, useState } from "react";

 export let CounterContext=createContext() ;

export default function CounterContextProvider({children}){
    const [counter, setcounter] = useState(50) ;
    
    
    return <CounterContext.Provider  value={{counter,setcounter}}>
        {children}
    </CounterContext.Provider>


 }
