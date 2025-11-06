import React from 'react'
import Ronald from '../assets/photo/Ronald.png'
import Star from '../assets/photo/Star.png'
import Guy from '../assets/photo/Guy.png'
import Kristin from '../assets/photo/Kristin.png'
import Robert from '../assets/photo/Robert.png'
import Savannah from '../assets/photo/Savannah.png'
import Courtney from '../assets/photo/Courtney.png'
function Testimonials() {
  return (
    <div className=' '>
      <div className='bg-[#F9F9FD] pb-[100px] dark:bg-[#020E2D]'>
        <div className='text-[20px] justify-items-center pt-[100px] font-medium'>         
          <p className='text-[#FF2D59] dark:text-[#FFCC00]'>Testimonials</p>
        </div>
        <div className='  text-center text-[42px] font-semibold'>
          <p className='dark:text-white'>Some testimonials from our customers</p>
        </div>
        <div className='flex ml-40 pt-[120px]'>
          <div className='bg-white w-[352px] h-[357px] shadow-[-15px_20px_70px_0px_rgba(76,64,247,0.2)] rounded-[20px] justify-items-center dark:bg-[#00113B]'>
            <img src={Ronald} className='mt-[-70px]'></img>
            <p className='text-[#111029] text-[24px] font-semibold mt-[-15px] dark:text-white'>Ronald Richards</p>
            <p className='text-[#ABAFC7] text-[16px] font-normal mt-2 dark:text-white'>Google inc.</p>
            <p className='whitespace-pre-line text-[#70798B] text-[18px] font-normal mt-6 dark:text-white'>{`Lorem ipsum dolor sit amet,\n consectetur adipiscing elit, sed\n do eiusmod tempor incididunt.`}</p>
            <img src={Star} className='mt-6'></img>
          </div>
          <div className='bg-[#FFFFFF] w-[352px] h-[357px] rounded-[20px] justify-items-center ml-8 dark:bg-[#00113B]'>
            <img src={Guy} className='mt-[-60px]'></img>
            <p className='text-[#111029] text-[24px] font-semibold mt-8 dark:text-white'>Guy Hawkins</p>
            <p className='text-[#ABAFC7] text-[16px] font-normal mt-2 dark:text-white'>Paypal inc.</p>
            <p className='whitespace-pre-line text-[#70798B] text-[18px] font-normal mt-6 dark:text-white'>{`Lorem ipsum dolor sit amet,\n consectetur adipiscing elit, sed\n do eiusmod tempor incididunt.`}</p>
            <img src={Star} className='mt-6'></img>
          </div>
          <div className='bg-[#FFFFFF] w-[352px] h-[357px] rounded-[20px] justify-items-center ml-8 dark:bg-[#00113B]'>
            <img src={Kristin} className='mt-[-60px]'></img>
            <p className='text-[#111029] text-[24px] font-semibold mt-8 dark:text-white'>Kristin Watson</p>
            <p className='text-[#ABAFC7] text-[16px] font-normal mt-2 dark:text-white'>Microsoft inc.</p>
            <p className='whitespace-pre-line text-[#70798B] text-[18px] dark:text-white font-normal mt-6 '>{`Lorem ipsum dolor sit amet,\n consectetur adipiscing elit, sed\n do eiusmod tempor incididunt.`}</p>
            <img src={Star} className='mt-6'></img>
          </div>
        </div>
        <div className='flex '>
          <div className='bg-[#FFFFFF] w-[352px] h-[357px] rounded-[20px] justify-items-center ml-40 mt-[120px] dark:bg-[#00113B]'>
            <img src={Robert} className='mt-[-60px]'></img>
            <p className='text-[#111029] text-[24px] font-semibold mt-8 dark:text-white'>Robert Fox</p>
            <p className='text-[#ABAFC7] text-[16px] font-normal mt-2 dark:text-white'>Facebook inc.</p>
            <p className='whitespace-pre-line text-[#70798B] text-[18px] dark:text-white font-normal mt-6 '>{`Lorem ipsum dolor sit amet,\n consectetur adipiscing elit, sed\n do eiusmod tempor incididunt.`}</p>
            <img src={Star} className='mt-6'></img>
          </div>
          <div className='bg-[#FFFFFF] w-[352px] h-[357px] rounded-[20px] justify-items-center ml-8 mt-[120px] dark:bg-[#00113B]'>
            <img src={Savannah} className='mt-[-60px]'></img>
            <p className='text-[#111029] text-[24px] font-semibold mt-8 dark:text-white'>Savannah Nguyen</p>
            <p className='text-[#ABAFC7] text-[16px] font-normal mt-2 dark:text-white'>Twitter inc.</p>
            <p className='whitespace-pre-line text-[#70798B] text-[18px] dark:text-white font-normal mt-6 '>{`Lorem ipsum dolor sit amet,\n consectetur adipiscing elit, sed\n do eiusmod tempor incididunt.`}</p>
            <img src={Star} className='mt-6'></img>
          </div>
          <div className='bg-[#FFFFFF] w-[352px] h-[357px] rounded-[20px] justify-items-center ml-8 mt-[120px] dark:bg-[#00113B]'>
            <img src={Courtney} className='mt-[-60px]'></img>
            <p className='text-[#111029] text-[24px] font-semibold mt-8 dark:text-white'>Courtney Henry</p>
            <p className='text-[#ABAFC7] text-[16px] font-normal mt-2 dark:text-white'>Apple inc.</p>
            <p className='whitespace-pre-line text-[#70798B] text-[18px] dark:text-white font-normal mt-6 '>{`Lorem ipsum dolor sit amet,\n consectetur adipiscing elit, sed\n do eiusmod tempor incididunt.`}</p>
            <img src={Star} className='mt-6'></img>
          </div>

        </div>

      </div>
    </div>
  )
}

export default Testimonials
