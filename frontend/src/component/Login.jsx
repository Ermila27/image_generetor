import React, { useState,useEffect , useContext } from 'react'
import { assets } from '../assets/assets'
import { formcontext } from '../context/Formcontext'
import {  useNavigate } from 'react-router-dom'
import axios from 'axios'
import { HashLoader} from "react-spinners";

import { context } from '../context/usercontext'
const Login = () => {
      const [state,setState]=useState('login')
     const navigate=useNavigate()
     const {showform,setshowform}=useContext(formcontext)
     const [err,seterr]=useState('');
    const [sucess,setsucess]=useState('');
    const [loading,setLoading]=useState(false)

  const {ustate,keskse}=useContext(context)
    const form = document.querySelector('form'); // Get the form element
    
 const handlesubmit =  (e) => {
    e.preventDefault(); 
    setLoading(true);
    const formData = new FormData(e.target); // e.target is the form
    const data = Object.fromEntries(formData.entries());
    const {username}=data;
  if (state === 'signup') {
    
         axios.post('http://localhost:1000/auth', {
         data: data,
         action: "signup"
      }).then((res)=>{

          setsucess('User signed up successfully')
           keskse({type:'setuser',value:username})
           const token=res.data.token;
           localStorage.setItem('token',token)
          setshowform(false);
       setLoading(false);
       
      }).catch((error)=>{
        if (error.response) {
          if(error.response.status===500){
            seterr(error.response.data.message);
            setTimeout(() => {
              seterr('')
            }, 4000);
          form.reset();
          setLoading(false)
          }
          
        } else if (error.request) {
          seterr('No response from the server.');
          setLoading(false)
        } else {
          seterr(error.message); 
          setLoading(false)
        }      })
 }
 if (state == 'login') {

  axios.post('http://localhost:1000/auth', {
    data: data,
    action: "login"
    
  })
  .then((res) => {
    setLoading(false)

    if (res.status == 200) {
      keskse({ type: 'setuser', value: res.data.username });
      keskse({type:'credit',value:res.data.credit});
      const {token}=res.data;
      localStorage.setItem('token',token)
      setshowform(false);
      setLoading(false)

    } else if (res.status == 400) {
      setLoading(false)

      // If status is 400 (User not found or invalid credentials)
      console.log('User not found or invalid credentials');
      seterr(`Error: ${res.data.message}`);
    } else if (res.status == 500) {
      console.log('Server error occurred');
      seterr(`Server error: ${res.data.message}`);
      setLoading(false)

    } else {
      console.log('Unexpected error occurred');
      seterr(`Unexpected error: ${res.status}`);
      setLoading(false)

    }
  })
  .catch((error) => {
    seterr( error.message);
    setLoading(false)

  });
}

    
    
    

};

  return (
    <form onSubmit={handlesubmit}>
    <div className='fixed backdrop:blur-lg    bg-opacity-60 flex justify-center items-center  bg-black inset-0 backd z-20' >
      <div className='flex justify-center items-center relative bg-white p-6 rounded '>
        <h1 className='text-4xl absolute right-10 top-0'><button type="button" onClick={()=>{
          setshowform(false)
        }}>x</button> </h1>
        <div>
       {state=='signup'?<div>{loading ? <HashLoader size={24} color="#36d7b7"/> :<h1 className='text-center text-xl py-4'>sign up</h1>}</div>:<div>{loading ? <HashLoader size={24} color="#36d7b7"/> :<h1 className='text-center text-xl py-4'>log in</h1>}</div>} 

  { state=="signup"? <div className='flex w-full rounded  border p-1 mb-3'>
        <img className='w-8' src={assets.profile_icon} alt="" />
      <input name='username'  className="w-72 outline-none  " type="text" placeholder='enter your name ' required/>
    </div>  :<p></p>

  }  

    <div className='flex w-full rounded  border p-1 mb-3 gap-2'>
        <img className='w-5' src={assets.email_icon} alt="" />
      <input type='email' required 
       name='email' className="w-72 outline-none  "  placeholder='email '  />
    </div> 
 
    <div className='flex w-full rounded gap-2 border p-1 mb-3'>
        <img className='w-4' src={assets.lock_icon} alt="" />
      <input  
        name='password' className="w-72 outline-none  " type="text" placeholder='password ' required/>
    </div>  

     {err?<p className='text-xs bg-white border-red-400 border-2 text-center border shadow-lg'>{err}</p>:<p></p>}


   <div className=''>
   <button  className=" py-2  sm:mt-4 bg-black text-white  hover:bg-opacity-100 bg-opacity-75 px-2 rounded   transition-all duration-300 "    >{state=='signup'?'create account':'log in' } </button>
   <p className="flex gap-2 py-2">
  {state === "login" ? (
<>
i dont have account      <button onClick={()=>{setState("signup")}} className="text-blue-500 font-bold">create account</button>

</>
  ) : (
    <div>
      I have already an account{" "}
      <button onClick={()=>{setState("login")}}   className="text-blue-500 font-bold ">Log in</button>
    </div>
  )}
</p>
    </div> 



        </div>
      
      </div>
    </div>
 </form>
  )
}

export default Login
