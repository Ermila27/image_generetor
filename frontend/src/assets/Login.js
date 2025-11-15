import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
      export default function Submit_form() {
      const [email,setemail]=useState("");
      const [emailerr,setemailerr]=useState("");
      const [error ,setError]=useState();
      const navigate=useNavigate();
      const [sucess ,setsucess]=useState();

      const isemailcorrect=()=>{
      const rege=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return rege.test(email);
    }
   


      const submithandlerForLogin=(e)=>{
        const emailInput=document.getElementById("email");

          e.preventDefault();
          let isvalid=true;
          if(isemailcorrect(email)){
          emailInput.style.border = " 2px solid green"; // Add a black border
          setemailerr("");
        }
        else{

          emailInput.style.border = "2px solid red"; // Add a black border
          setemailerr("wrong email")
          isvalid=false;
        };

      
       //
       if(isvalid){
        fetch('http://localhost:1000/Login',{
          method:'post',
          headers:{
            'Content-Type':'application/json', // tell server we're sending JSON data
          },
          body:JSON.stringify({useremail:email}) }).then((res)=>{
            if(!res.ok){
              return res.json().then((err)=>{
                throw new Error(err.message);
                
              })
            }
            return res.json();
          }).then((result)=>{
            navigate(result.redirect)
          }).catch((err)=>{
            console.log(err.message);
            setError(err.message);
            setemail("")
           const removestyle= document.getElementById("email")
           removestyle.style.border="none";
          
          setTimeout(() => {
            setError("")
          }, 2500);
          })
       }
 }
    return (
      <div className='bg-gradient-to-r from bg-gradient-to-r from-black via-white to-gray-500 h-screen flex justify-center items-center '>
       
   { <form className='     ' id='sub' onSubmit={submithandlerForLogin}>
<div className='bg-gray-600 text-white p-12 rounded-lg shadow-lg shadow-blue-800 w-96 h-96 '>
          {error &&  <p className='text-red-200  m-3'> {error}   <span className="text-white bg-blue-600  p-1  border-solid   "  ><NavLink to="# ">help</NavLink> </span>  </p>}
          {sucess && <p className='text-xl text-green-500'>sucess</p>}
          
                <input id='email'  placeholder="email" value={email}
            className=' border-1 p-2 border-solid border-white  w-full  shadow-xl text-black'
             type="text" 
             
             onChange={(e)=>{
             setemail(e.target.value);
             console.log(email)
            }}

/>          
        <span> {emailerr && <p>{emailerr}</p>}</span> 

          <br/>
          <br/>
         <button className='  text-lg  text-white p-1 rounded bottom-24 mb-4  w-72 bg-gradient-to-r from-purple-400 via-blue-500 to bg-gray-60000 '>Log in</button><br/>
         <span className='text-orange-300 text-  ml-8'> Already have account <NavLink to="/Submitform">sin up</NavLink></span>
           </div>
</form> }



      </div>
    )
  }
  