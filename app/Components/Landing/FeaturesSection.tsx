import React from 'react'
import Image from 'next/image'
import PhoneImage from '@/assets/features/mobile.svg'
import WebImage from '@/assets/features/web.svg'
import LeftVector from '@/assets/features/left-vector.svg'
import RightVector from '@/assets/features/right-vector.svg'

const FeaturesSection = () => {
  return (
    <div className=' flex flex-col mt-16 items-center md:text-xl lg:text-2xl xl:text-2xl'>
        <h2 className=' text-5xl md:text-6xl'>Features</h2>
        <div className="flex flex-col mt-8  lg:hidden items-center text-center">
            <span>Post, like, share, and follow without the pressure of usernames or numbers</span>
            <Image src={PhoneImage} alt='mobile' quality={100}/>
            <span>No need to worry about how many likes or followers you have</span>
        </div>
        <div className=' relative hidden lg:block'>
            <span className=' w-56 absolute bottom-[48%] right-[117%] text-center'>Post, like, share, and follow without the pressure of usernames or numbers</span>
            <Image src={LeftVector} alt='left-vector' quality={100} className=' absolute bottom-[28%] right-[77%]' />
            <Image src={PhoneImage} alt='mobile' quality={100} />
            <Image src={RightVector} alt='right-vector' quality={100} className=' absolute top-[31%] left-[78%]' />
            <span className=' w-60 absolute bottom-[24%] left-[114%] text-center'>No need to worry about how many likes or followers you have</span>

        </div>
        <div className='flex flex-col mt-12 items-center gap-y-6'>
            <Image src={WebImage} alt='web' quality={100}/>
            <span>Stress-free expression and freedom of speech</span>

        </div>
      
    </div>
  )
}

export default FeaturesSection
