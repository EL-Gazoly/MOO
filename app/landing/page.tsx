"use client"
import { Header } from './header';
import React from 'react'
import Image from 'next/image'
import BackGroundDark from '@/assets/background/dark.svg'
import BackGroundLight from '@/assets/background/light.svg'
import HeroSection from './HeroSection';
import CountDownSection from './CountDownSection';
import FeaturesSection from './FeaturesSection';


const Landing = () => {
  return (
    <div className=' relative w-screen h-screen'>
        <Image 
            src={BackGroundLight}
            layout='fill'
            objectFit='cover'
            quality={100}
            alt='dark background'
            className='w-full h-full'
        />
        <div className=' absolute top-0 left-0  pt-[52px] px-5 w-full'>
         <Header />
         <HeroSection />
        <CountDownSection />
        <FeaturesSection />
         

           

        </div>
    Home
    
    </div>
  )
}

export default Landing
