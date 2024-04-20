import React from 'react'
import { k2d } from '../../fonts'

const CountDownSection = () => {
  return (
    <div className={` flex flex-col item-center mt-[70px] gap-y-5`}>
        <div className={` flex flex-col gap-y-2 text-center`}>
            <h2 className={` text-5xl md:text-6xl font-medium`}>MOO Countdown</h2>
            <span className=' text-base sm:text-lg md:text-xl'>Reviling the Follower and Likes in</span>
        </div>

        <span className=' text-center text-[64px]'>45:30:21</span>

      
    </div>
  )
}

export default CountDownSection
