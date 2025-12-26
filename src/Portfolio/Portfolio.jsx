import React from 'react'
import poert1 from '../img/poert1.png'
import port2 from '../img/port2.png'
import port3 from '../img/port3.png'

export default function Portfolio() {
  return<>
   <div className='text-center'>
    <h1 className='font-bold text-4xl uppercase text-center mt-8 relative  after:w-20 after:h-1 after:bg-blue-700 after:end-[52%] after:bottom-[-83%] after:absolute 
    before:absolute before:w-20 before:h-1 before:bg-blue-700 before:start-[52%] before:bottom-[-83%]'>portfolio</h1>
     <i class="fa-solid fa-star pt-6      "></i></div>
  <div className="container mx-auto xl:max-w-7xl py-11">
    <div className='grid  md:grid-cols-3 gap-10'>
<div className=' relative group '>
   <img src={poert1} className="rounded-md" alt="" />
    <div className='text-center flex justify-center items-center absolute inset-0  bg-[rgba(41,177,152,0.75)] opacity-0 group-hover:opacity-100 transition-opacity
    duration-300'>
<i class="fa-solid text-9xl text-white fa-plus"></i>
    </div>
</div>
<div className=' relative group '>
    <img src={port2} className='rounded-md' alt="" />
     <div className='text-center flex justify-center items-center absolute inset-0  bg-[rgba(41,177,152,0.75)] opacity-0 group-hover:opacity-100 transition-opacity
    duration-300'>
<i class="fa-solid text-9xl text-white fa-plus"></i>
    </div>
</div>
<div className=' relative group '>
    <img src={port3} className='rounded-md' alt="" />
     <div className='text-center flex justify-center items-center absolute inset-0  bg-[rgba(41,177,152,0.75)] opacity-0 group-hover:opacity-100 transition-opacity
    duration-300'>
<i class="fa-solid text-9xl text-white fa-plus"></i>
    </div>
</div>
<div className=' relative group '>
    <img src={poert1} className='rounded-md' alt="" />
     <div className='text-center flex justify-center items-center absolute inset-0  bg-[rgba(41,177,152,0.75)] opacity-0 group-hover:opacity-100 transition-opacity
    duration-300'>
<i class="fa-solid text-9xl text-white fa-plus"></i>
    </div>
</div>
<div className=' relative group '>
    <img src={port2} className='rounded-md' alt="" />
     <div className='text-center flex justify-center items-center absolute inset-0  bg-[rgba(41,177,152,0.75)] opacity-0 group-hover:opacity-100 transition-opacity
    duration-300'>
<i class="fa-solid text-9xl text-white fa-plus"></i>
    </div>
</div>
<div className=' relative group '>
    <img src={port3} className='rounded-md' alt="" />
     <div className='text-center flex justify-center items-center absolute inset-0  bg-[rgba(41,177,152,0.75)] opacity-0 group-hover:opacity-100 transition-opacity
    duration-300'>
<i class="fa-solid text-9xl text-white fa-plus"></i>
    </div>
</div>
    </div>
  </div>
  
  
  </>
}