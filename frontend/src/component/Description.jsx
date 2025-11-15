import React from 'react'
import { assets } from '../assets/assets'

const Description = () => {
  return (
    <div className='flex justify-center item-center mt-4 sm:mt-8'>
       
      <div className='w-11/12'>
        <div className='text-center'>
        <h1 className='text-3xl capitalize mb-1 dark:text-purple-500'>crate ai image </h1>
        <p className='text-neutral-600 dark:text-gray-400'>this is some text man</p>
        </div>
       
 <div className='sm:flex item-center justify-around gap-2 sm:gap-6 p-4   '>
    <img className='w-72' src={assets.sample_img_2} alt="" />
    <div>
    <h1 className='text-3xl m-8 dark:bg-gradient-to-r from-white to-purple-600 dark:text-transparent bg-clip-text'>introducing the Ai-powred text to image generator</h1>
    <hr className="w-11/12 flex justify-center items-center border-gray-400 my-4" />

    <div className='m-4'>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis, eius? 
    Ratione cumque adipisci quae eum necessitatibus consectetur.
     Quibusdam officiis cumque saepe commodi ab doloremque? Ut quae
      facilis laboriosam dignissimos reprehenderit?</p>
<br />
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis, eius? 
    Ratione cumque adipisci quae eum necessitatibus consectetur.
     Quibusdam officiis cumque saepe commodi ab doloremque? Ut quae
      facilis laboriosam dignissimos reprehenderit?</p>
    </div>
   
    </div>
    
 </div>
      </div>
    </div>
  )
}

export default Description
