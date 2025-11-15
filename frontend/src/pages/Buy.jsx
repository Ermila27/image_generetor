import React from 'react'
import { plans } from '../assets/assets'
import BuyCart from '../component/BuyCart'

const Buy = () => {
  return (
    <div className='flex justify-center items-center dark:bg-black dark:text-white'>
      <div>
        <h1 className='capitalize text-3xl text-center sm:p-8 p-6 dark:bg-gradient-to-r from-white to-purple-600 dark:text-transparent bg-clip-text'>see the plan</h1>
        <hr className="w-11/12 flex justify-center items-center border-gray-400 my-4" />

        <div className='sm:flex dark:text-white dark:text-opacity-80 justify-center items-center gap-4  p-5'>
        {plans.map((data,index)=>(
          <div key={index}>
          <BuyCart props={data}/>
          </div>
        ))}
        </div>
      </div>
    </div>
  )
}

export default Buy
