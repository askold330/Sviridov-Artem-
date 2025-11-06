import React from 'react'
import Sovet from '../assets/photo/Sovet.png'
import Rod from '../assets/photo/Rod.png'
function Docm() {
  return (
    <div className='justify-center flex flex-col w-full relative -z-10 gap-10 dark:bg-[#00113B]'>
        <div className='relative top-100 -z-20'>
          <img src={Rod} className='w-full absolute'/>
        </div>
        <div className='text-[20px] justify-items-center mt-[170px] font-medium'>
          <p className='text-[#FF2D59] dark:text-[#FFCC00]'>Our Services</p>
        </div>
        <div className='  text-center text-[42px] font-semibold'>
          <p className='whitespace-pre-line dark:text-white'>{`See what our profile is like and how we work for your \n business`}</p>
        </div>
        <div className='w-full flex flex-col justify-center items-center'> 
          <img src={Sovet} className='w-[1120px] h-[650px]'/>
        </div>

    </div>
  )
}

export default Docm
