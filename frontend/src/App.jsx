import { BrowserRouter,Routes,Route } from "react-router-dom";
import './index.css'
import Home from "./pages/Home";
import Buy from "./pages/Buy";
import Result from "./pages/result";
import History from "./pages/History";
import Layout from "./component/Layout";
import { useContext, useEffect, useState } from "react";
import Formcontext from "./context/Formcontext";
import jwt_decode from 'jwt-decode';
import { context } from "./context/usercontext";
  function App() {
     const {useState,keskse}=useContext(context)
     const token = localStorage.getItem('token'); 
  useEffect(() => {
    if(token){
      const decode=jwt_decode(token)
      keskse({type:'setuser',value:decode.username}),
      keskse({type:'credit',value:decode.credit});

    }else{
      console.log('no tokennnn')
    }
  

  }, [])
  
  return (
    <BrowserRouter>

    <Layout className="min-h-screen bg-gradient-to-b from-teal-50 to-orange-50 px-4 sm:px-10">
    <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/buy" element={< Buy/>}/>
    <Route path="/result" element={<Result/>}/>
    <Route path="/history" element={<History/>}/>
    </Routes>
    </Layout>
  
    </BrowserRouter>
  )
}

export default App
