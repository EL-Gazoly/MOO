import Logo from '../../assets/icons/logo.svg';
import DarkLogo from '../../assets/icons/dark-logo.svg';
import { useTheme } from '../../contexts/ThemeContext';
import FacebookLight from '../../assets/icons/facebook.svg';
import FacebookDark from '../../assets/icons/facebook-dark.svg';
import LinkedInLight from '../../assets/icons/linkedin.svg';
import LinkedInDark from '../../assets/icons/linkedin-dark.svg';
import TwitterLight from '../../assets/icons/twitter.svg';
import TwitterDark from '../../assets/icons/twitter-dark.svg';
import InstagramLight from '../../assets/icons/instagram.svg';
import InstagramDark from '../../assets/icons/instagram-dark.svg';

const Footer = () => {
    const { isDarkMode } = useTheme();

    return (
        <div className='grid grid-cols-1 md:grid-cols-2 w-full gap-2 md:gap-x-[194px] white-background dark:bg-lightMode-primary py-12 px-16'>
            <div className='grid grid-cols-2 place-items-center md:gap-x-32 lg:gap-x-56'>
                <div className='w-[167.879px] h-[54px]'>
                    <img src={isDarkMode ? DarkLogo : Logo} alt="logo" className='' />
                </div>
                <div className='grid grid-cols-1 place-items-center text-center gap-y-2 w-44'>
                    <div className="icons flex flex-row items-center gap-x-3">
                        <div className="facebook">
                            <img src={isDarkMode ? FacebookDark : FacebookLight} alt="" />
                        </div>
                        <div className="linked-in">
                            <img src={isDarkMode ? LinkedInDark : LinkedInLight} alt="" />
                        </div>
                        <div className="twitter">
                            <img src={isDarkMode ? TwitterDark : TwitterLight} alt="" />
                        </div>
                        <div className="instgram">
                            <img src={isDarkMode ? InstagramDark : InstagramLight} alt="" />
                        </div>
                    </div>
                    <footer className='hidden md:block'>&copy; MOO inc 2023</footer>
                </div>
            </div>
            <div className="form form-control gap-y-2 w-80 sm:w-96 justify-self-center font-k2d">
                <label htmlFor="">Get in Touch</label>
                <input type="email" placeholder="Enter your email" className="input input-bordered w-full max-w-md bg-white dark:bg-lightMode-primary" />
                <textarea placeholder="Message" className="textarea textarea-bordered textarea-md w-full max-w-md bg-white dark:bg-lightMode-primary" />
            </div>
            <footer className='flex justify-self-center md:hidden'>&copy; MOO inc 2023</footer>
        </div>
    );
}

export default Footer;
