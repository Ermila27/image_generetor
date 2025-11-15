import React, { useContext,useState } from 'react'
import Layout from '../component/Layout'
import { assets } from '../assets/assets'
import  Steps from '../component/Steps'
import Description from '../component/Description'
import Testimonial from '../component/Testimonial'
import Magic from '../component/Magic'
import { Navigate, useNavigate } from 'react-router-dom'
import { formcontext } from '../context/Formcontext'
import Usercontext from '../context/usercontext'
const Home = () => {
    const [err,seterr]=useState('');
    const token = localStorage.getItem('token'); // Get token from localStorage
   const {showform,setshowform}=useContext(formcontext)
  
  const navigate=useNavigate();
 
  return (

<div className=' dark:bg-gray-950 dark:text-white  '>

  <div className='flex  relative justify-center text-center items-center data:bg-black'>        

  <div>
  <p className='text-xs w-72 m-4 rounded-full p-2 dark:bg-black dark:text-white  inline-flex justify-center  gap-2 bg-blue-50 border-black border'>best text to image generatoer <img src={assets.star_icon} alt="" />  </p>
  <h1 className=" capitalize sm:text-7xl text-black text-4xl mt-10 dark:text-transparent dark:bg-gradient-to-r dark:from-white dark:to-purple-600 bg-clip-text">
  unleash your creativity with   <br /><span className="text-blue-700">Ai-generated </span>, art
</h1>
    <p className='p-3 text  flex justify-center items-center text-center'>Lorem ipsum dolor, sit amet consectetur adipisicing elit.
       Dolorum reiciendis.</p>
       <button onClick={()=>{
        if(token){
          navigate('/result')
        }
        else{
          setshowform(true)
        }
       
        }} className='w-auto sm:text-lg items-center gap-2 bg-black dark:hover:bg-slate-800 hover:scale-105 transition-all duration-500 text-white inline-flex px-4 rounded-full text-center sm:px-8 py-2 mt-8'>generate image <img className='w-6' src={assets.star_group} alt="" /></button>
       <div className='flex justify-center items-center gap-2 mt-6'>
        {Array(6).fill('').map((item,inded)=>(
          <div key={inded} className='flex justify-center items-center gap-2 '>
            <img className='w-14 rounded cursor-pointer hover:scale-110 transition-all duration-150' src={assets.sample_img_1} alt="" />
          </div>
         ))}
       </div>
       <p className='m-2 text-neutral-600'> sample image generated from ai  </p>
    
  </div>
  </div>
  <hr className="w-11/12 flex justify-center items-center border-gray-400 my-4" />



 <Steps/>
<Description/>
<Testimonial/>
<Magic/>
</div>    
  )
}

export default Home
