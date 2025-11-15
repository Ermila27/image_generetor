import React, {  useContext, useState } from 'react'
import {assets} from '../assets/assets'
import { createSearchParams, NavLink, useNavigate } from 'react-router-dom'
import { context } from '../context/usercontext'
import { formcontext } from '../context/Formcontext'
import Login from './Login'
import { FiSun } from "react-icons/fi";
import { FaMoon } from "react-icons/fa";
import { IoMdLogOut } from "react-icons/io";
import { MdOutlineHomeWork } from "react-icons/md";

const Nav = () => {
  const {ustate,keskse}=useContext(context)
  const [loading,setLoading]=useState(false)
  const {user,credit }=ustate;
  const [dark, setDark] = useState(false);
    const navigate=useNavigate();
   const {showform,setshowform}=useContext(formcontext)
  const [err,seterr]=useState('');
  console.log(credit);
  const theme=()=>{
    document.documentElement.classList.toggle('dark'); 
    setDark(!dark)
   }
  return (
    <div className='sticky top-0 bg-white dark:bg-gray-900 z-50'>
            <div className='flex justify-between py-3 px-2 sm:px-14 '>
            <div className=''>
<NavLink > <img width="50" className='dark:tect-red-400 bg-white' height="50" src="https://img.icons8.com/ios-filled/50/filezilla.png" alt="filezilla"/></NavLink>
</div>
 {user?
 <div className=''>
  <div className='flex items-center gap-2 sm:gap-5'>
  
    <NavLink to={'/'}>
    <MdOutlineHomeWork size={28} className='dark:text-gray-400 hover:border-b-2 hover:border-b-purple-700 transition-all duration-200' />
    </NavLink>
    <button onClick={()=>{navigate('/buy')}} className='flex dark:bg-black dark:text-white items-center gap-2 bg-blue-100 px-2 sm:px-6 py-2 rounded-full hover:scale-105 transition-all duration-150 '>
    <img className='w-5 sm:block hidden' src={assets.credit_star} alt="" />
    <p className='text-xs sm:text-sm'>credit left:{credit}</p>

    </button>
    <div className='hidden flex sm:block text-gray-600'>
      <div className='flex  text-center gap-1 justify-center items-center'>
      <img className='w-10  dark:w-8 ' src={assets.profile_icon} alt="" />
      <p className='dark:bg-gradient-to-r from-white to-purple-600 dark:text-transparent bg-clip-text'>{user}</p>
      </div>
   
    </div>
  <button >  
      <NavLink to="/history"><p className='sm:px-4 px-1 dark:bg-transparent dark:border  dark:bg-gradient-to-r from-white to-purple-600 dark:text-transparent bg-clip-text hover:bg-black  hover:border-b-2 hover:border-b-purple-700 z-10 w-full py-1 transition-all duration-400 dark:hover:border-purple-700 duration-500 bg-gray-200 dark:rounded-full'>my history</p></NavLink>
  </button>

        <button onClick={theme} className=''>
          {dark?<FiSun className='dark:text-white' />:<FaMoon />

          }

        </button>
  
    <div  className='flex hover:border-b-2 hover:border-b-purple-700'  onClick={
        ()=>{
          localStorage.removeItem("token");
          keskse({type:'setuser',value:null})
          navigate('/')

        }
      }>
  <button  ><IoMdLogOut className='dark:text-white' /> </button>  

  <button className='dark:bg-gradient-to-r from-white to-purple-600 dark:text-transparent bg-clip-text'>log out</button>

    </div>
  </div>
 </div>:<div className='flex justify-center sm:gap-5 items-center gap-2'>
   <h3 onClick={()=>{navigate("/buy")}} className='dark:bg-gradient-to-r from-white to-purple-600 dark:text-transparent bg-clip-text cursor-pointer '>pricing </h3>

   <button onClick={()=>{
    setshowform(true);
   }} className=' bg-black px-7 sm:px-10 text-sm py-2 rounded-full hover:border-white hover:border transition-all duration-100 text-white'>
    login
    </button>
    <button onClick={theme} className=''>
          {dark?<FiSun className='dark:text-white' />:<FaMoon />

          }

        </button>
  </div>}

  </div>
            {showform?<Login/>:<span></span> } 

    </div>




  
    
 
           
    
  )
}

export default Nav
