import Logo from '../../assets/icons/logo.svg'
import DarkLogo from '../../assets/icons/dark-logo.svg'
import { useTheme } from '../../contexts/ThemeContext'
import FacebookLight from '../../assets/icons/facebook.svg'
import FacebookDark from '../../assets/icons/facebook-dark.svg'
import LinkedInLight from '../../assets/icons/linkedin.svg'
import LinkedInDark from '../../assets/icons/linkedin-dark.svg'
import TwitterLight from '../../assets/icons/twitter.svg'
import TwitterDark from '../../assets/icons/twitter-dark.svg'
import InstagramLight from '../../assets/icons/instagram.svg'
import InstagramDark from '../../assets/icons/instagram-dark.svg'

const Footer = () => {
    const { isDarkMode } = useTheme()
  return (
    <div className=' flex flex-col md:flex-row w-full gap-2 md:gap-x-[194px] white-background dark:bg-lightMode-primary'>
        <div className=' flex flex-row items-center justify-center md:gap-x-32 lg:gap-x-56'>
            <div className=' w-[167.879px] h-[54px] px-9'>
            <img src={isDarkMode?DarkLogo :Logo} alt="logo" className='' />
            </div>
            <div className='flex flex-col text-center gap-y-2'>
                <div className="icons flex flex-row items-center gap-x-3 mt-4">
                <div className="facebook">
                    <img src={isDarkMode? FacebookDark : FacebookLight} alt="" />
                </div>
                <div className="linked-in">
                    <img src={isDarkMode? LinkedInDark : LinkedInLight} alt="" />
                </div>
                <div className="twitter">
                    <img src={isDarkMode? TwitterDark : TwitterLight} alt="" />
                </div>
                <div className="instgram">
                    <img src={isDarkMode? InstagramDark : InstagramLight} alt="" />
                </div>
                </div>
                <footer className='hidden sm:block'>  &copy; MOO inc 2023</footer>
            </div>
        </div>
        <div className="form form-control gap-y-2 mx-2 font-k2d">
            <label htmlFor="">Get in Touch</label>
        <input type="email" placeholder="Enter your email" className="input input-bordered w-full max-w-md bg-white dark:bg-lightMode-primary" />
        <textarea placeholder="Message" className="textarea textarea-bordered textarea-md w-full max-w-md bg-white dark:bg-lightMode-primary" />
        </div>

    </div>
  )
}

export default Footer