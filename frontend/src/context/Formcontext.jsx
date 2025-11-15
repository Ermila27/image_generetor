import { createContext, useContext, useState } from "react";
  
 
  export const formcontext=createContext();
 import React from 'react'
 
 const Formcontext = ({children}) => {
    const [showform,setshowform]=useState(false);
   return (
    <formcontext.Provider value={{showform,setshowform}}>
        {children}
    </formcontext.Provider>
   )
 }
 
 export default Formcontext
 
 