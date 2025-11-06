import React from 'react'
import Zak from '../assets/photo/Zak.png'
import Strelka1 from '../assets/photo/Strelka1.png'
import Strelka2 from '../assets/photo/Strelka2.png'
import Linia from '../assets/photo/Linia.png'

function Mark() {
  return (
       <div className='bg-[#FE9602]  pb-[100px] dark:bg-[#00113B]'>
        <div>
            <img src={Zak} className='justify-self-center pt-[100px]'></img>
        </div>
        <div className='flex justify-center'>
            <div className='mr-[200px] mt-[60px]'>
                <img src={Strelka1} className=''></img>
            </div>
            <div>
                <p className='whitespace-pre-line text-center text-[28px] text-[#FFFFFF] font-light'>{`We are serious about providing our best service to\n all the customers we help. Customers satisfaction is\n our number one priority.`}</p>

            </div>
            <div className='ml-[200px] mt-[60px]'>
                <img src={Strelka2} className=''></img>
            </div>
        </div>
        <div className='text-center justify-center '>
            <p className='text-white text-[20px] font-semibold mt-11'>Mark Garfield</p>
            <p className='text-white text-[20px] font-semibold mt-2'>CEO & Head of Product</p>
        </div>
        <div>
            <img src={Linia} className='ml-[725px] mt-6 '></img>

        </div>
    </div>
  )
}

export default Mark
