import { useState } from "react"
import Header from "../../components/Header"
import Cow from '../../assets/images/cow.png'
import { useTheme } from '../../contexts/ThemeContext'
import PhoneLightShap from '../../assets/images/Phone-light.png'
import WebLightshap from '../../assets/images/web-light.png'
import PhoneDarkShap from '../../assets/images/Phone-dark.png'
import WebDarkShap from '../../assets/images/web-dark.png'
import Footer from "../../components/Footer"
const Landing = () => {
    const [showFullText, setShowFullText] = useState(false);
    const { isDarkMode } = useTheme()
  return (
    <div className=' '>
       <Header />
       <div className="flex flex-col text-lightMode-primary dark:text-darkMode-primary  h-screen">
            <div className="home flex flex-col sm:flex-row sm:justify-between xl:mx-28 px-4">
                <div className="intro-text flex flex-col items-start text-left sm:w-[1005px] gap-y-4 sm:gap-y-8">
                    <h1 className=" font-ranchers text-[58px] md:text-8xl">Stress-free <br /> social media <br /> experience.</h1>
                    <p className="text-base sm: break-words lg:hidden w-[320px]">
                        <span >Introducing MOO, the social media app for stress-free expression. No usernames or numbers,
                        </span>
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
            <button className=" bg-lightMode-primary text-darkMode-primary xl:mx-32 dark:bg-darkMode-primary dark:text-lightMode-primary sm:text-xl py-4 w-[232px] rounded-lg mt-4 sm:mt-8 ">
                    Join MOO
            </button>
            <div className="body flex flex-col items-center justify-center text-center">
                 <div className="coutdown-div mt-[70px] grid grid-cols-1  gap-y-6 text-center">
                    <div className="top font-k2d grid grid-cols-1 sm:gap-y-9 text-center">
                        <h1 className=" text-4xl sm:text-[64px] ">MOO Countdown</h1>
                        <span className=" text-base sm:text-xl">Reviling the Follower and Like in</span>
                    </div>
                    <div className="flex gap-2 sm:gap-5 items-center justify-center mb-16">
                        <div>
                            <span className="countdown font-k2d text-4xl">
                                <span style={{"--value":15}}></span>
                            </span>
                            days
                        </div> 
                        <div>
                            <span className="countdown font-k2d text-4xl">
                                <span style={{"--value":10}}></span>
                            </span>
                            hours
                        </div> 
                        <div>
                            <span className="countdown font-k2d text-4xl">
                            <span style={{"--value":24}}></span>
                            </span>
                            min
                        </div> 
                        <div>
                            <span className="countdown font-k2d text-4xl">
                            <span style={{"--value":24}}></span>
                            </span>
                            sec
                        </div>
                        </div>
                 </div>
                 <div className="features  font-k2d text-lightMode-primary dark:text-darkMode-primary flex flex-col gap-y-8 items-center justify-center">
                    <h1 className=" text-5xl">Features</h1>
                    <div className=" flex flex-col sm:flex-row items-center justify-center">
                    <span className=" md:w-[315] md:text-3xl w-80">Post, like, share, and follow without the pressure of usernames or numbers</span>
                    <div className="w-[145.76px] h-[320px] md:w-[291.663px] md:h-[590px] flex items-center justify-center" >
                        <img  src={isDarkMode? PhoneDarkShap : PhoneLightShap} alt="phone shape" />
                    </div>
                    <span className="md:w-80 md:text-3xl">No need to worry about how many likes or followers you have</span>
                    </div>
                 </div>

                 <div className=" flex flex-col items-center justify-center gap-y-6">
                    <div className=" w-[329px] h-[185.063px] md:w-[834px] md:h-[470px]">
                        <img src={isDarkMode? WebDarkShap : WebLightshap} alt="web based shape" />
                    </div>
                    <span className=" w-[424px] sm:text-3xl mb-20">Stress-free expression and freedom of speech</span>
                 </div>
            </div>
            <Footer />

          
          
       </div>

    </div>
  )
}

export default Landing