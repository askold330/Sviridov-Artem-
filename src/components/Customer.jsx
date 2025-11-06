import Exclude from '../assets/photo/Exclude.png'

function Customer() {
  return (
    <div className='bg-[#F9F9FD] flex items-center justify-center gap-[100px] h-[900px] mt-10 dark:bg-[#00113B]'>
        <div className='flex gap-[60px]'>
            <div className='mt-[60px] gap-[60px] flex flex-col'>
                <div className='w-[175px] h-[175px] bg-[#383838] rounded-[10px] flex flex-col items-center justify-center dark:bg-[#4C40F7]'>
                    <p className='text-[#4C40F7] text-[40px] dark:text-white'>70K+</p>
                    <p className="text-[#6B6B6B] text-center dark:text-white opacity-70">We have more than customers</p>
                </div>
                                <div className='w-[175px] h-[175px] bg-[#FFFFFF] rounded-[10px] flex flex-col items-center justify-center dark:bg-[#4C40F7]'>
                    <p className='text-[#FF2D59] text-[40px]'>10M+</p>
                    <p className="text-[#6B6B6B] text-center dark:text-white opacity-70">People who are helped because of our hard work</p>
                </div>
            </div>
            <div className='gap-[60px] flex flex-col'>
                                <div className='w-[175px] h-[175px] bg-[#FFFFFF] rounded-[10px] flex flex-col items-center justify-center dark:bg-[#4C40F7]'>
                    <p className='text-[#FF6800] text-[40px]'>100+</p>
                    <p className="text-[#6B6B6B] text-center dark:text-white opacity-70">Projects we have completed</p>
                </div>
                <div className='w-[175px] h-[175px] bg-[#FFFFFF] rounded-[10px] flex flex-col items-center justify-center dark:bg-[#4C40F7]'> 
                    <p className='text-[#4ADB61] text-[40px]'>200+</p>
                    <p className="text-[#6B6B6B] text-center dark:text-white opacity-70">Support from world-renowned companies</p>
                </div>

            </div>
        </div>
             <div className='flex flex-col gap-[20px]'>
            <p className='text-[45px] whitespace-pre-line font-semibold leading-13 dark:text-white'>{`Customer\n satisfaction is\n our first priority`}</p>
            <p className='text-[#6B6B6B] whitespace-pre-line font-semibold leading-7 dark:text-white'>
                {'We serve many customers, ranging from small\nbusinesses, medium entrepreneurs, to world-\nrenowned companies. Their satisfaction is our\n pleasure. We strive to provide the best service by:'}</p>
            <div className="text-[#6B6B6B] flex gap-4 dark:text-white">
                <img src={Exclude} className='w-[24px] h-[24px] '/>
                <p>Provide idea support from our creative team</p>
            </div>
            <div className='text-[#6B6B6B] flex gap-4 dark:text-white'>
                <img src={Exclude} className='w-[24px] h-[24px] '/>
                <p>Provide attractive and professional design services</p>
            </div>
            <div className='text-[#6B6B6B] flex gap-4 dark:text-white'>
                <img src={Exclude} className='w-[24px] h-[24px] '/>
                <p>Support for service 24 hours a week</p>
            </div>
            <div className='text-[#6B6B6B] flex gap-4 dark:text-white'>
                <img src={Exclude} className='w-[24px] h-[24px] '/>
                <p>Helping our customers to grow their business</p>
            </div>
            <div className='text-[#6B6B6B] flex gap-4 dark:text-white'>
                <img src={Exclude} className='w-[24px] h-[24px] '/>
                <p>Provide support to market products through online marketplace </p>
            </div>
        </div>
    </div>
  )
}

export default Customer
