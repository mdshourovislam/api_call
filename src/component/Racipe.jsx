import React from 'react'

const Racipe = ({cuisine,mealType,image,name}) => {
  return (
    <div className='bg-blue-200 w-[400px]  p-5 rounded-[10px] m-10 shadow-2xl shadow-gray-400'>
        <div className='w-full h-[300px] bg-amber-50 rounded-2xl'><img className='w-full h-[300px]' src={image} alt="" /></div>

        <h1 className='ml-2 mt-3 text-teal-50 text-2xl'>{name}</h1>
        <h2 className='ml-2 mt-3 text-teal-50 text-2xl'>cuisine:-{cuisine}</h2>
        <h2 className='ml-2 mt-3 text-teal-50 text-2xl'>mealType:-{mealType}</h2>

        <button className='w-full bg-white h-[50px] mt-3 rounded-2xl text-2xl
         text-blue-400 font-bold active:scale-[1.1]'>ADD TO CART</button>


    </div>
  )
}

export default Racipe