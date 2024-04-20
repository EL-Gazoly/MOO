import React from 'react'
import { ranchers, k2d, nunito } from '../../fonts'
import { Button } from '@nextui-org/button'
import Image from 'next/image'
import CowImage from '@/assets/cow/index.svg'
const HeroSection = () => {
  return (
    <div className=' flex flex-col mt-[34px]  gap-y-10'>
      <div className=' flex flex-col gap-y-4'>
        <h1 className={`${ranchers.className} text-[58px] text-left leading-normal`}>
          Stress-free <br /> social media <br />  experience.
        </h1>
        <p className={`text-base text-primary-light/60`}>
        Introducing MOO, the social media app for stress-free expression. No usernames or numbers.
        </p>
        <Button className={`  mt-6 w-[172px] h-[53px] rounded text-2xl`} color='primary'> Join MOO </Button>
  
      </div>
      <Image src={CowImage} alt='cow' />
     

      
    </div>
  )
}

export default HeroSection
