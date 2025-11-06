import React from 'react'
import Space from '../assets/photo/Space.png'
import Corner from '../assets/photo/Corner.png'
import Room from '../assets/photo/Room.png'
import Room2 from '../assets/photo/Room2.png'
import Space2 from '../assets/photo/Space2.png'
import Room3 from '../assets/photo/Room3.png'

function Decoration() {
  return (
    <div className='dark:bg-[#00113B]'>
         <div className='text-[20px] justify-items-center pt-[170px] font-medium'>
          <p className='text-[#FF2D59] dark:text-[#FFCC00]'>Working space</p>
        </div>
        <div className='  text-center text-[42px] font-semibold'>
          <p className='whitespace-pre-line dark:text-white'>{`Let’s meet our interior room decoration`}</p>
        </div>
        <div className='flex mt-[60px]'>
            <div >
                <img src={Space} className='ml-40'/>
            </div>
            <div>
                <img src={Corner} className='ml-8'/>
            </div>
            <div>
                <img src={Room} className='ml-8'/>
            </div>

        </div>
        <div className='flex mt-[60px]'>
            <div >
                <img src={Room2} className='ml-40 mt-[-155px]'/>
            </div>
            <div>
                <img src={Space2} className='ml-8 mt-[-25px]'/>
            </div>
            <div>
                <img src={Room3} className='ml-8 mt-[-105px]'/>
            </div>

        </div>
    </div>
  )
}

export default Decoration
