import { useState } from "react"
import Header from "../../components/Header"
import Cow from '../../assets/images/cow.png'
const Landing = () => {
    const [showFullText, setShowFullText] = useState(false);
  return (
    <div className=''>
       <Header />
       <div className="flex flex-col px-4  text-lightMode-primary dark:text-darkMode-primary xl:mx-28">
            <div className="home flex flex-col sm:flex-row sm:justify-between">
                <div className="intro-text flex flex-col items-start text-left sm:w-[1005px] gap-y-4 sm:gap-y-8">
                    <h1 className=" font-ranchers text-[58px] md:text-8xl">Stress-free <br /> social media <br /> experience.</h1>
                    <p className="text-base sm: break-words lg:hidden w-[365px]">
                        Introducing MOO, the social media app for stress-free expression. No usernames or numbers,
                        {showFullText && (
                        <>
                            {" just posting, liking, sharing and following. And at the end of the year, all counts will be revealed to everyone and the website will restart. Join MOO and experience social media without the stress."}
                        </>
                        )}
                        {!showFullText && (
                        <span
                            onClick={() => setShowFullText(true)}
                            className="cursor-pointer underline text-gray-400"
                        >
                            {"... "}
                            View more
                        </span>
                        )}
                    </p>
                    <p className=" hidden font-k2d  lg:block text-lg">Introducing MOO, the social media app for stress-free expression. No <br /> usernames or numbers, just posting, liking, sharing and following. <br /> And at the end of the year, all counts will be revealed to everyone <br /> and the website will restart. Join MOO and experience social media <br /> without the stress.</p>
                </div>
                <div className="intro-img text-k2d text-2xl py-3">
                    <img src={Cow} alt="cow" className=" w-[372px] h-[211px] sm:w-[587.495px] sm:h-[347px]" />
                </div>
              
            </div>
            <button className=" bg-lightMode-primary text-darkMode-primary dark:bg-darkMode-primary dark:text-lightMode-primar py-4 w-[232px] rounded-lg mt-4 sm:mt-8">
                    Join MOO
            </button>
       </div>

    </div>
  )
}

export default Landing