import React from "react";
import Image from "next/image";
import { Button } from "@nextui-org/button";
import LightLogo from '@/assets/logo/light.svg'
import DarkLogo from '@/assets/logo/dark.svg'
import { k2d } from "../fonts";
export function Header() {
  return <div className=' flex w-full items-center justify-between'>
                <Image src={LightLogo} width={126} height={46} alt='logo' />
                <div className='flex items-center justify-center gap-x-4'>
                    <Button className={`${k2d.className} w-[77px] h-8 rounded`} color='primary'>Sign In</Button>
                  

                </div>

            </div>;
}
  