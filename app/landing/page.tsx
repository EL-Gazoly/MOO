import './style.css'
import { Header } from '../Components/Landing/header';
import React from 'react'
import HeroSection from '../Components/Landing/HeroSection';
import CountDownSection from '../Components/Landing/CountDownSection';
import FeaturesSection from '../Components/Landing/FeaturesSection';
import Footer from '../Components/Landing/Footer';


const Landing = () => {
  return (
    <div className='relative w-screen h-screen landing-page light-landing-page pt-[52px]'>
   
        <div className='flex flex-col px-5'>
            <Header />
            <HeroSection />
            <CountDownSection />
            <FeaturesSection />
        </div>
        
        <Footer />

</div>

  )
}

export default Landing
