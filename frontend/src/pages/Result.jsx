import { useContext, useState } from "react";
import { assets } from "../assets/assets";
import axios from "axios";
import { HashLoader} from "react-spinners";
import { context } from '../context/usercontext'
import jwt_decode from 'jwt-decode';
import { formcontext } from "../context/Formcontext";
import { Navigate, useNavigate } from "react-router-dom";
const Result = () => {
const {ustate,keskse}=useContext(context);
   const {showform,setshowform}=useContext(formcontext)
 const navigate=useNavigate();
  const [history,sethistory]=useState([]);
  const [image,setImage]=useState(assets.sample_img_1);
  const [err,seterr]=useState('')
  const [isloaded,setIsloaded]=useState(false);
  const [loading ,setLoading]=useState(false);
  const [ques,setques]=useState('')
  const token = localStorage.getItem('token'); 
  const isques= ques;
    if(!token){
      return <div className="flex justify-center items-center h-screen bg-neutral-900">
        <div>
        <h1 className="text-5xl text-center text-white capitalize ">401You must be logged in to access this page</h1>
        <h2 className="text-center bg-gradient-to-r text-transparent bg-clip-text  p-2 text-2xl from-purple-600 to-white ">only authenticate user acess the page </h2>
        </div>
       {setshowform(true)}
        </div>
    }
      const decode=jwt_decode(token)
    
    const {username}=decode
   
   const submitHandler= (e)=>{
   e.preventDefault();
    const input= document.getElementById("input");
    input.value=""
   setLoading(true);
   axios.post('http://localhost:1000/image',{
    prompt:ques,
    token:username
     
   }).then((res)=>{
    sethistory(prevHistory => [...prevHistory, ques]);
    setImage(res.data.resultImage); 
    setLoading(false);
    setIsloaded(true)
    keskse({type:'credit',value:res.data.credit});

   }).catch((err)=>{
    setLoading(false);
    setIsloaded(false);
    setImage(assets.sample_img_1)
    seterr(err.message);
   })
   }
  return (
    <div className="grid grid-cols-6 mb-6  ">
        {history.length>0 ?   <div className="bg-black min-h-screen  text-neutral-200 text-opacity-80">
          <div className="w-full break-words flex justify-center">
            <div className="flex justify-center items-center">
            <div>
             <button onClick={()=>{
              navigate('/history')
             }} className="rounded-full text-opacity-80 p-2 hover:shadow-inner hover:bg-black hover:text-opacity-100 transition-all duration-300 hover:shadow-purple-500 text-center m-4 bg-gray-700 text-white border-purple-700 flex justify-center items-center">visit my history</button>
{history.map((his,index)=>(
  <div key={index}>
    <ul className="p-1"><li>.{his}</li></ul>
  </div>
))}
            </div>
            </div>
           

          </div>
</div>:<p></p>}
      <div className="grid col-span-4">
          <div className="flex justify-center items-center flex-col  ">
      <form className="flex justify-center items-center flex-col"  onSubmit={submitHandler} >
         <div>
      <div className="flex justify-center items-center  text-center p-4">
        <div>
        <img className="w-80 " src={image} alt="" />
    {err? <p>{err}</p>:<p></p>}

        </div>
      
        </div> 
    {isloaded?  <div className="flex  justify-between gap-6 py-5">
      <button onClick={()=>setIsloaded(false)} className="rounded-full outline-none text-black py-2 border border-neutral-400 px-2 sm:px-14 " type="submit" >generate another</button>
      <a href={image} download className="rounded-full py-2 bg-black text-white px-2 sm:px-14 " type="submit" >download </a>
      </div>:<div  id='' className=' sm:flex items-center justify-center gap-2'>
<input  
  id='input'
  // value={input}
  type="text"
  placeholder="What do you want to know?"
  onChange={(e)=>{
   setques(e.target.value);
  }}

  className="px-8 py-3 rounded-md w-full  text-gray-100    bg-[#2F2F2F] focus:outline-none focus:ring- w-full sm:w-96 "
/> 
<div className="  ">   
   <button id='ans' className={`text-white mt-2 sm:mt-0   rounded-md ${isques?"bg-blue-900 transition-all hover:scale-105  hover:shadow-lg border hover:bg-gray-800  rounded-full":"bg-slate-600 border-collapse text-opacity-45 rounded-lg shadow-2xl cursor-not-allowed  bg-opacity-80"} `} ><p id='' disabled={!isques} type='submit' >{loading?<HashLoader size={24} color="#36d7b7"/>: <span className="flex justify-center items-center p-2  "><img className="w-8 hidden sm:block" src={assets.star_group}/><p className="">generate image</p></span>}
   </p></button>
</div>
</div>}  
      </div>
    
     

      </form>
  
     
    </div>
    </div>
    
  
    </div>

  )
}

export default Result;

