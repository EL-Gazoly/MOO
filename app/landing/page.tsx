"use client"
import { Header } from './header';
import React from 'react'
import Image from 'next/image'
import BackGroundDark from '@/assets/background/dark.svg'
import BackGroundLight from '@/assets/background/light.svg'
import HeroSection from './HeroSection';
import CountDownSection from './CountDownSection';
import FeaturesSection from './FeaturesSection';
import Footer from './Footer';


const Landing = () => {
  return (
    <div className=' relative w-screen h-screen'>
        <Image 
            src={BackGroundLight}
            layout='fill'
            objectFit='cover'
            quality={100}
            alt='dark background'
            className='w-screen h-screen'
        />
        <div className=' absolute top-0 left-0 flex flex-col  pt-[52px]  w-full'>
        <div className='flex flex-col px-5'>
        <Header />
        <HeroSection />
        <CountDownSection />
        <FeaturesSection />
        </div>
        <Footer />
         

           

        </div>
    Home
    
    </div>
  )
}

export default Landing
