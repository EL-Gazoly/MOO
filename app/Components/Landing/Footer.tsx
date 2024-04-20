import React from 'react'
import Image from 'next/image'
import Logo from '@/assets/logo/light.svg'
import { Button, Input, Textarea } from '@nextui-org/react'
import { nunito } from '../../fonts'
import Facebook from '@/assets/footer/facebook'
import LinkedIn from '@/assets/footer/LinkedIn'
import Twitter from '@/assets/footer/Twitter'
import Instgram from '@/assets/footer/Instgram'

const Footer = () => {
  return (
    <div className={`${nunito.className} flex flex-col mt-8 w-full bg-[#EDEDED] px-4 py-8 gap-y-10 pb-4`}>
        <div className="flex items-center justify-between">
            <Image src={Logo} alt='logo' width={100} height={37}/>
            <div className=' flex items-center gap-x-4'>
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

        </div>

        <div className='flex flex-col  gap-y-3 text-left '>
            <span>Get in Touch</span>
            <Input placeholder='Enter your email' className=' placeholder:text-[#A8ACBF]' />
            <Textarea placeholder='Enter your message' className=' placeholder:text-[#A8ACBF]' />
            <Button color='primary' className='w-[102px] h-8 rounded-[28px] self-end'>Send</Button>
            <span className=' text-center'>
            &copy; MOO inc 2023
            </span>

        </div>


      
    </div>
  )
}

export default Footer
