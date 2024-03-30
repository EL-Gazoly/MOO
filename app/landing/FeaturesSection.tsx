import React from 'react'
import Image from 'next/image'
import PhoneImage from '@/assets/features/mobile.svg'
import WebImage from '@/assets/features/web.svg'


const FeaturesSection = () => {
  return (
    <div className=' flex flex-col mt-16 items-center'>
        <h2 className=' text-5xl'>Features</h2>
        <div className="flex flex-col mt-8  items-center text-center">
            <span>Post, like, share, and follow without the pressure of usernames or numbers</span>
            <Image src={PhoneImage} alt='mobile' quality={100}/>
            <span>No need to worry about how many likes or followers you have</span>

        </div>
        <div className='flex flex-col mt-12 items-center gap-y-6'>
            <Image src={WebImage} alt='web' quality={100}/>
            <span>Stress-free expression and freedom of speech</span>

        </div>
      
    </div>
  )
}

export default FeaturesSection
