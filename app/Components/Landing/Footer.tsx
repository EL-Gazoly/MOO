import React from 'react'
import Image from 'next/image'
import Logo from '@/assets/logo/light.svg'
import { Button, Input, Textarea } from '@nextui-org/react'
import { nunito } from '../../fonts'
import Facebook from '@/assets/footer/Facebook'
import LinkedIn from '@/assets/footer/LinkedIn'
import Twitter from '@/assets/footer/Twitter'
import Instgram from '@/assets/footer/Instgram'

const Footer = () => {
  return (
    <div className={`${nunito.className} grid grid-cols-2 md:grid-cols-3 items-center md:justify-between mt-8 w-full bg-[#EDEDED] px-4 md:px-6 py-8 gap-y-10 pb-4 lg:px-36`}>
       
            <Image src={Logo} alt='logo' className=' w-24 h-9 sm:w-28 md:w-32 lg:w-40 md:h-14'/>
            <div className=' flex flex-col gap-y-5 items-center justify-self-end md:justify-self-start'>
                <div className=' flex items-center gap-x-4 '>
                <Button isIconOnly color='primary' radius='full'  >
                    <Facebook fill='#E6E6E6' />
                </Button>
                <Button isIconOnly color='primary' radius='full' >
                    <LinkedIn fill='#E6E6E6' />
                </Button>
                <Button isIconOnly color='primary' radius='full' >
                    <Twitter fill='#E6E6E6' />
                </Button>
                <Button isIconOnly color='primary' radius='full' >
                    <Instgram fill='#E6E6E6' />
                </Button>

                </div>
                <span className=' text-center hidden md:block'>
                &copy; MOO inc 2023
                </span>
            </div>
      

        <div className=' col-span-2 justify-self-center md:col-span-1 w-full max-w-96 flex flex-col  gap-y-3 text-left m '>
            <span>Get in Touch</span>
            <Input placeholder='Enter your email' className=' placeholder:text-[#A8ACBF]' />
            <Textarea placeholder='Enter your message' className=' placeholder:text-[#A8ACBF]' />
            <Button color='primary' className='w-[102px] h-8 rounded-[28px] self-end'>Send</Button>
            <span className=' text-center md:hidden'>
            &copy; MOO inc 2023
            </span>

        </div>


      
    </div>
  )
}

export default Footer
