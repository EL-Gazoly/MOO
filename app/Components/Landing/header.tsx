import React from "react";
import Image from "next/image";
import { Button } from "@nextui-org/button";
import LightLogo from '@/assets/logo/light.svg'
import DarkLogo from '@/assets/logo/dark.svg'
import { k2d } from "../../fonts";
export function Header() {
  return <div className=' flex w-full items-center justify-between'>
                <Image src={LightLogo} width={126} height={46} className=" w-32 h-12 md:w-40 md:h-14" alt='logo' />
                <div className='flex items-center justify-center gap-x-4'>
                    <Button className={` w-[77px] md:w-24 h-8 md:h-10 rounded-lg md:rounded uppercase hidden md:block`} color='primary'>Sign Up</Button>
                    <Button className={` w-[77px] md:w-24 h-8 md:h-10 rounded-lg md:rounded uppercase`} color='primary'>Sign In</Button>
                  

                </div>

            </div>;
}
  