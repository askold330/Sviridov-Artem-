import React from 'react'
import Logo from '../assets/photo/Logo.png'
import Logo2 from '../assets/photo/Logo2.png'
function Logotip() {
  return (
    <div className='dark:bg-[#020E2D] pb-[200px]'>
        <div className='text-[20px] justify-items-center  font-medium'>
          <p className='text-[#FF2D59] dark:text-[#FFCC00]'>Some of Our Great Customers</p>
        </div>
        <div className='  text-center text-[42px] font-semibold'>
          <p className='whitespace-pre-line dark:text-white'>{`Some of the companies we have worked with`}</p>
        </div>
        <div>
          <img src={Logo} className='ml-100 mt-[100px]'/>
        </div>
         <div>
          <img src={Logo2} className='ml-100 mt-[50px]'/>
        </div>
    </div>
  )
}

export default Logotip
