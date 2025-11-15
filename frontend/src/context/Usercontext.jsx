import React, { Children, createContext, useReducer } from 'react'

export const context=createContext();
const Usercontext = ({children}) => {
    const servant=(state,action)=>{
        switch (action.type) {
            case 'setuser':return {
...state , user:action.value
 }  
case 'credit':{
  return {
    ...state , credit:action.value  
  }
}      
            }
        }
        
    const initialstate={
        user:null,
        credit:5
    }
    const [ustate,keskse ]=useReducer(servant,initialstate)
  return (
    <context.Provider value={{ustate,keskse}}>
      
      {children}

    </context.Provider>
  )
}

export default Usercontext
