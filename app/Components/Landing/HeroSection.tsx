import React from 'react'
import { ranchers, k2d, nunito } from '../../fonts'
import { Button } from '@nextui-org/button'
import Image from 'next/image'
import CowImage from '@/assets/cow/index.svg'
const HeroSection = () => {
  return (
    <div className=' flex flex-col md:items-center md:flex-row mt-[34px] md:justify-between  gap-y-10'>
      <div className=' flex flex-col gap-y-4'>
        <h1 className={`${ranchers.className} text-6xl lg:text-7xl xl:text-8xl text-left leading-normal lg:leading-[1.4] xl:leading-[1.4] `}>
          Stress-free <br /> social media <br />  experience.
        </h1>
        <p className={`text-base md:text-lg text-primary-light/60 sub-text max-w-[356px] md:max-w-[555px]`}>
        Introducing MOO, the social media app for stress-free expression. No usernames or numbers.
        </p>
        <Button className={`  mt-6 w-[172px] h-[53px] rounded text-2xl`} color='primary'> Join MOO </Button>
  
      </div>
      <Image src={CowImage} alt='cow' className=' w-[372px] h-[211px] md:w-[400px] md:h-auto lg:w-fit lg:h-fit self-center ' />
     

      
    </div>
  )
}

export default HeroSection
