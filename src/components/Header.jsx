import React from 'react'
import c from '../assets/photo/C.png'

const Header = () => {
    return (
        <div className='flex px-40 py- items-center justify-between dark:bg-[#00113B]'>
            < div className=''>
                <img src={c} alt='' />
            </div>
            <div className='flex gap-30'>
                <p className='text-[#4C40f7] text-[20px] font-semibold dark:text-[#FFCC00]'>Home</p>
                <p className='text-[20px] font-semibold dark:text-white'>Works</p>
                <p className='text-[20px] font-semibold dark:text-white'>About</p>
            </div>
            <div>
                <button className='bg-[#4C40F7] w-40 h-16 text-white rounded-[20px] shadow'>Contact us</button>
            </div>
        </div>
    )
}

export default Header
