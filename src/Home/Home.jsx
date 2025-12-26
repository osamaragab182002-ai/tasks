import React from 'react'
import avataaars from '../img/avataaars.svg'
export default function Home() {
  return <>
  <div className='bg-green-500 h-10/12'>
    <div className='items-center flex justify-center flex-col py-14'>
        <img src={avataaars} className='w-60 pb-10' alt="" />
        <h1 className='font-bold text-5xl text-white'>start Framework</h1>
        <p className='text-white py-8'>Graphic Artist - Web Designer - Illustrator</p>
    </div>
  </div>
  
  
  </>
}