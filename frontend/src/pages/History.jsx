import React, { useEffect, useState } from 'react'
import { formcontext } from '../context/Formcontext';
import axios from 'axios'
import jwt_decode from 'jwt-decode';
import { useContext } from 'react';
import { assets } from '../assets/assets';
import step_icon_3 from '../assets/step_icon_3.svg'
import { HashLoader } from 'react-spinners';
import { context } from '../context/usercontext'

const History = () => {
    const {ustate,keskse}=useContext(context)
  
    const [history,sethistory]=useState([]);
    const [loading,setLoading]=useState(false);
    const [err,seterr]=useState('')
   const {showform,setshowform}=useContext(formcontext)
    const token=localStorage.getItem('token');
    if(!token){
setshowform(true);
    }
          const decode=jwt_decode(token)
    
           const {username}=decode;
           useEffect(() => {
            setLoading(true)
            axios.post('http://localhost:1000/history',{
              username:username
             }).then((res)=>{
              sethistory(res.data.history);
              setLoading(false);
             keskse({type:"credit",value:res.data.history[1].credit})
            console.log(res.data.history)
              
          }).catch((err)=>{
              seterr(err.message)
              setLoading(false)
          })
            
           }, [])
           
        if(loading){
          return(
            <div className='h-screen flex justify-center items-center bg-black'>
              <HashLoader size={50} color="#36d7b7"/>
            </div>
          )
        }

  return (
    <div className='flex justify-center items-center w-full sm:block'>
       <div className='dark:bg-black bg-gray-200 min-h-screen dark:text-white '>
      {err? <p></p>:<h1 className='flex justify-center items-center text-center capitalize p-4  opacity-75 text-5xl'>my history</h1>}  
      {history? <div className='sm:flex  justify-center  text-white gap-4 items-center'>
        {history.map((data, index) => (
  <div className='relative sm:flex justify-center w-72 mb-4 sm:mb-0 items-center shadow-lg rounded bg-white text-black  p-4 group' key={index}>
    <div>
    <p className='flex justify-center p-2 text-center items-center'>{data.prompt}</p>
    <img src={data.imageUrl} alt="Generated Image" className="w-full h-auto" />
    <a href={data.imageUrl} download={`image-${index}.png`} className='hidden group-hover:block absolute  transition-all duration-200 left-8 bottom-10'>
      <img className='w-10 ' src={step_icon_3} alt="Download Icon" />
    </a>
    </div>
   
  </div>
))}

      </div>:
      <div className='bg-black'><p className='text-4xl text-white '>NO history found</p></div>}
      {err?<div className='flex justify-center items-center h-96'><div className='flex justify-center items-center text-xl  w-72 rounded-full text-black border-2 border-red-400 bg-pink-200 px-6 py-3'>{err}</div></div>:<p></p>}
    </div>

    </div>
  
     )
}

export default History
