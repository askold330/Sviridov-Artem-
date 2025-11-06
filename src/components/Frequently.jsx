import React from 'react'
import Yelow from '../assets/photo/Yelow.png'
import Blue from '../assets/photo/Blue.png'
import Strel from '../assets/photo/Strel.png'
import Arrow from '../assets/photo/Arrow.png'
function Frequently() {
  return (
    <div className='dark:bg-[#00113B] relative -z-10'>
      <div className='pb-[200px]'>
        <div className='relative -z-20'>
          <img src={Yelow} className='absolute w-[894px] h-[993px] top-[-700px] left-[780px]' />
          <img src={Blue} className='absolute w-[734px] h-[1005px] -left-20 ' />
            
        </div>
        <div className='text-[20px] justify-items-center pt-[170px] font-medium'>
          <p className='text-[#FF2D59] dark:text-[#FFCC00]'>Frequently Ask Question</p>
        </div>
        <div className='  text-center text-[42px] font-semibold mt-[15px]'>
          <p className='dark:text-white'>Some of our frequently asked questions</p>
        </div>
        <div className='ml-40 mt-[60px]'>
          <div className=' bg-white block border-2 h-60 w-[1120px] rounded-lg border-[#4C40F7] dark:bg-[#00113B]'>
            <div className='flex'>
              <p className='text-[16px] text-[#111029] pl-8 pt-8 font-medium dark:text-white'>What are the services provided to customers?</p>
              <img src={Arrow} className='mt-8 ml-[695px]'></img>

            </div>
            {/* <img src={LineBlock8} className='pt-7 pl-8' ></img> */}
            <div >
              <p className='whitespace-pre-line text-[#6B6B6B] text-[18px] pt-7 pl-8 dark:text-white'>{`Hello, we provide various services to help your business grow and develop. We help provide ideas, create designs,\n develop websites and mobile applications, provide support for the growth of business ideas, to help customers\n market their products online through the marketplace.`} </p>
            </div>
          </div>
        </div>
        <div className='ml-40 mt-8'>
          <div className=' bg-white block border-2 h-[88px] w-[1120px] rounded-lg border-[#D8D8D8] dark:bg-[#00113B]'>
            <p className='text-[16px] text-[#111029] pl-8 pt-8 font-medium dark:text-white'>How can I submit a proposal for cooperation?</p>
            <img src={Strel} className='mt-[-25px] ml-[1070px]' ></img>

          </div>
        </div>
        <div className='ml-40 mt-8'>
          <div className=' bg-white block border-2 h-[88px] w-[1120px] rounded-lg border-[#D8D8D8] dark:bg-[#00113B]'>
            <p className='text-[16px] text-[#111029] pl-8 pt-8 font-medium dark:text-white'>I come from a faraway place, can collaboration be done full time online through several meeting applications?</p>
            <img src={Strel} className='mt-[-25px] ml-[1070px]' ></img>
          </div>
        </div>
        <div className='ml-40 mt-8'>
          <div className=' bg-white block border-2 h-[88px] w-[1120px] rounded-lg border-[#D8D8D8] dark:bg-[#00113B]'>
            <p className='text-[16px] text-[#111029] pl-8 pt-8 font-medium dark:text-white'>How do I get the payment complete?</p>
            <img src={Strel} className='mt-[-25px] ml-[1070px]' ></img>
          </div>
        </div>
        <div className='ml-40 mt-8 '>
          <div className=' bg-white block border-2 h-[88px] w-[1120px] rounded-lg border-[#D8D8D8] dark:bg-[#00113B]'>
            <p className='text-[16px] text-[#111029] pl-8 pt-8 font-medium dark:text-white'>How long can the collaboration last?</p>
            <img src={Strel} className='mt-[-25px] ml-[1070px]' ></img>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Frequently
