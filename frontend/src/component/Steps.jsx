import React from 'react'
import {stepsData} from '../assets/assets'
const Steps = () => {
  return (
    <div className='flex justify-center items-center text-center mt-12'>
      <div>
        <h1 className='text-3xl capitalize dark:bg-gradient-to-r from-white to-purple-600 dark:text-transparent bg-clip-text'>how it works </h1>
        <h3 className='text-neutral-800 m-2 text-lg dark:text-gray-300'>this is text below how it worksmand </h3>
        <div>
        {stepsData.map((data,index)=>(
              <div className='py-3 cursor-pointer ' key={index}>
                 <div className='flex gap-4 p-2  hover:bg-blue-50  dark:hover:border-purple-600  dark:hover:bg-black hover:scale-105 border shadow-lg transition-all duration-500 rounded'>
                    <img src={data.icon} alt="" />
                 <div className=''>   
                      <p className='sm:float-left font-semibold'>{data.title} </p> <br />
                     <p className='text-sm'>{data.description}</p>  
                 </div>
               
                 </div>
            </div>
        ))}
        </div>
      </div>
    </div>
  )
}

export default Steps
