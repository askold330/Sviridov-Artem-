import React from 'react'
import vector from '../assets/photo/vector.png'
import Group from '../assets/photo/Group.png'
import Design from '../assets/photo/Design.png'
import Web from '../assets/photo/Web.png'
import App from '../assets/photo/App.png'
import Business from '../assets/photo/Business.png'
import Digital from '../assets/photo/Digital.png'
import Strelka2 from '../assets/photo/Strelka2.png'

function Poverful() {
  return (
    <div className='  text-black dark:bg-[#00113B]'>
      <div className='relative -z-20'>
        <img src={vector} className='absolute w-full top-[580px]' />
      </div>
      <div className='text-[20px] justify-items-center  pt-[170px] font-medium'>
        <p className='text-[#FF2D59] dark:text-[#FFCC00]'>Our Services</p>
      </div>
      <div className='  text-center text-[42px] font-semibold'>
        <p className='whitespace-pre-line dark:text-white'>{`The various services we provide to make your\n business more powerful`}</p>
      </div>
      <div className='mt-[60px] flex justify-start'>
        <div className=' bg-[#4C40F7] rounded-2xl ml-48  pt-[30px] shadow-[-10px_30px_70px_0px_rgba(76,64,247,0.5)] p-11 gap-11 h-[458px] w-[352px]'>
          <img src={Group} className='pl-[55px]'/>
          <div className='text-white text-center'>
            <p className='text-[20px] mb-4 font-semibold'>Ideate</p>
            <p className='whitespace-pre-line text-[18px] font-extralight'>{`We help you develop creative\n ideas so that your business can\n grow more rapidly`}</p>
            <div className='pl-[110px] pt-11'>
              <div className='bg-[#ffffff] w-[45px] h-[45px] rounded-3xl'>
                <img src={Strelka2} className='pl-[17px] pt-[17px]'/>
              </div>
            </div>

          </div>
        </div>
        <div className=' bg-white rounded-2xl   pt-[30px] shadow-[-10px_30px_70px_0px_rgba(219,222,225,0.4)] p-11 gap-11 h-[458px] w-[352px] dark:bg-[#00113B] dark:shadow-[-10px_30px_70px_0px_rgba(76,64,247,0.2)]'>
          <div>
            <img src={Design} className='pl-[55px]'/>
            <div className='text-black text-center dark:text-white'>
              <p className='text-[20px] mb-4 font-semibold'>Design</p>
              <p className='whitespace-pre-line text-[18px] font-extralight'>{`We provide services with the\n best designs than our designer\n team for your business`}</p>
              <div className='pl-[110px] pt-11'>
                <div className='bg-[#F3F4F6] w-[45px] h-[45px] rounded-3xl'>
                  < img src={Strelka2} className='pl-[17px] pt-[17px]'/>
                </div>
              </div>
            
            </div>
          </div>
        </div>
        <div className=' bg-white rounded-2xl   pt-[30px] shadow-[-10px_30px_70px_0px_rgba(219,222,225,0.4)] p-11 gap-11 h-[458px] w-[352px] dark:bg-[#00113B] dark:shadow-[-10px_30px_70px_0px_rgba(76,64,247,0.2)]'>
          <div>
            <img src={Web} className='pl-[55px]'/>
            <div className='text-black text-center dark:text-white'>
              <p className='text-[20px] mb-4 font-semibold'>Web Development</p>
              <p className='whitespace-pre-line text-[18px] font-extralight'>{` We help develop company\n websites to be more\n professional and attractive`}</p>
              <div className='pl-[110px] pt-11'>
                <div className='bg-[#F3F4F6] w-[45px] h-[45px] rounded-3xl'>
                  < img src={Strelka2} className='pl-[17px] pt-[17px]'/>
                </div>
              </div>
            
            </div>
          </div>
        </div>
      </div>
      <div className='mt-[60px] flex justify-start'>
        <div className=' bg-white rounded-2xl ml-48  pt-[30px] shadow-[-10px_30px_70px_0px_rgba(76,64,247,0.5)] p-11 gap-11 h-[458px] w-[352px] dark:bg-[#00113B] dark:shadow-[-10px_30px_70px_0px_rgba(76,64,247,0.2)]'>
          <img src={App} className='pl-[55px]'/>
          <div className='text-black text-center dark:text-white'>
            <p className='text-[20px] mb-4 font-semibold'>App Development</p>
            <p className='whitespace-pre-line text-[18px] font-extralight'>{`We help develop company\n mobile apps to be more\n professional and attractive`}</p>
            <div className='pl-[110px] pt-11'>
              <div className='bg-[#F3F4F6] w-[45px] h-[45px] rounded-3xl'>
                <img src={Strelka2} className='pl-[17px] pt-[17px]'/>
              </div>
            </div>

          </div>
        </div>
        <div className=' bg-white rounded-2xl   pt-[30px] shadow-[-10px_30px_70px_0px_rgba(219,222,225,0.4)] p-11 gap-11 h-[458px] w-[352px] dark:bg-[#00113B] dark:shadow-[-10px_30px_70px_0px_rgba(76,64,247,0.2)]'>
          <div>
            <img src={Business} className='pl-[55px]'/>
            <div className='text-black text-center dark:text-white'>
              <p className='text-[20px] mb-4 font-semibold'>Business Growth</p>
              <p className='whitespace-pre-line text-[18px] font-extralight'>{`We also provide services by\n providing input for your\n business growth`}</p>
              <div className='pl-[110px] pt-11'>
                <div className='bg-[#F3F4F6] w-[45px] h-[45px] rounded-3xl'>
                  < img src={Strelka2} className='pl-[17px] pt-[17px]'/>
                </div>
              </div>
            
            </div>
          </div>
        </div>
        <div className=' bg-white rounded-2xl   pt-[30px] shadow-[-10px_30px_70px_0px_rgba(219,222,225,0.4)] p-11 gap-11 h-[458px] w-[352px] dark:bg-[#00113B] dark:shadow-[-10px_30px_70px_0px_rgba(76,64,247,0.2)]'>
          <div>
            <img src={Digital} className='pl-[55px] '/>
            <div className='text-black text-center dark:text-white'>
              <p className='text-[20px] mb-4 font-semibold'>Digital marketing</p>
              <p className='whitespace-pre-line text-[18px] '>{` We also help you market your\n products through an online\n marketplace`}</p>
              <div className='pl-[110px] pt-11'>
                <div className='bg-[#F3F4F6] w-[45px] h-[45px] rounded-3xl'>
                  < img src={Strelka2} className='pl-[17px] pt-[17px]'/>
                </div>
              </div>
            
            </div>
          </div>
        </div>
      </div>
    </div>
    
  )
}

export default Poverful
