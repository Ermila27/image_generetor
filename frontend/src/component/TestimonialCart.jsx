import React from 'react'

const TestimonialCart = ({props}) => {
  return (
    <div className=' p-4 flex justify-center items-center text-center     '>
      <div className='flex justify-center items-center'>
        
        <div className=' dark:border-purple-700  hover:scale-105 dark:hover:border-white border shadow-lg transition-all duration-500 rounded'>
        <img  className=' p-2' src={props.image } alt="" />
        <p className='text-lg'>{`name:${props.name} `}</p>
        <p className='text-lg py-2'>{`role:${props.role} `}</p>
        <p className='p-4'>{`${props.text} `}</p>
        </div>
       

        <div>

        </div>

      </div>
    </div>
  )
}

export default TestimonialCart
