import React from 'react'
import { testimonialsData } from '../assets/assets'
import TestimonialCart from './TestimonialCart'
const Testimonial = () => {
  return (
    <div className='p-14'>
      <div>
        <div>
        <h1 className='text-3xl text-center py-8 dark:bg-gradient-to-r from-white to-purple-600 dark:text-transparent bg-clip-text'>Customer Testimonials </h1>
        <p className='text-neutral-500 text-center mb-2'>what our user are saying</p>
        </div>
       
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
            {testimonialsData.map((data,index)=>(
            <div key={index}>
                <TestimonialCart props={data}/>
            </div>
                
            ))}
        </div>
      </div>
    </div>
  )
}

export default Testimonial
