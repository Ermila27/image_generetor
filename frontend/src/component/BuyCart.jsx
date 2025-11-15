import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import {context} from '../context/Usercontext'
const BuyCart = ({props}) => {
    const {ustate}=useContext(context)
    const {user}=ustate;
  return (
    <div className='mb-6 w-full hover:scale-105 border shadow-lg transition-all duration-500 rounded'>
        <div className='px-4 shadow-xl sm:py-12'>
        <img className=' text-white dark:bg-gradient-to-r from-white to-purple-600 dark:text-transparent ' src={assets.instagram_icon} alt="" />
        <p className='text-lg p-2 font-semibold'>{props.id}</p>
        <p className='text-lg '>{props.desc}</p>
        <p className='font bold py-2'>{`$${props.price }/${props.credits}  credit`}</p>
      <button className="dark:bg-gray-700 dark:border-2 dark:hover:border-purple-700 dark:hover:bg-black py-2 mb-4 sm:mt-6 bg-black text-white  hover:bg-opacity-100 bg-opacity-75 px-2 sm:px-14  transition-all duration-300 " type="submit" >{user?'purchase':'Get started'}</button>

        </div>
    

    </div>
  )
}

export default BuyCart
