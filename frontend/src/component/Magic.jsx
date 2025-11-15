import React,{useContext} from 'react'
import { assets } from '../assets/assets'
import { formcontext } from '../context/Formcontext'
import { Navigate, useNavigate } from 'react-router-dom'

const Magic = () => {
     const {showform,setshowform}=useContext(formcontext)
     const token = localStorage.getItem('token'); // Get token from localStorage
  const navigate=useNavigate();

  return (
    <div className='sm:py-12 text-center flex justify-center items-center'>
        <div>
        <h1 className='py-4 text-4xl '>See the Magic</h1>
  <button onClick={()=>{
        if(token){
          navigate('/result')
        }
        else{
          setshowform(true)
        }
       
        }} className='w-auto sm:w-96 sm:text-lg items-center gap-2 hover:bg-black bg-gray-600 hover:scale-105 transition-all duration-200 dark:border-white dark:hover:border-purple-400 dark:border text-white flex  justify-center px-4 rounded-full text-center sm:px-8 py-2 mt-8 mb-4'>generate image <img className='w-6' src={assets.star_group} alt="" /></button>
        
        </div>
    
    </div>
  )
}

export default Magic
