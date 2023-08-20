import Logo from '../../assets/icons/logo.svg'
import DarkLogo from '../../assets/icons/dark-logo.svg'
import { useTheme } from '../../contexts/ThemeContext'

const Header = () => {
    const { isDarkMode } = useTheme()
  return (
    <div className="heading w-full flex flex-wrap items-center py-8 px-4 justify-between font-k2d">
    <div className="logo w-32 h-11 md:w-[151px] md:h-14">
        <img src={isDarkMode? DarkLogo : Logo} alt="logo" className='' />
    </div>
    <div className="sign-buttons flex item-center gap-x-3 uppercase text-white dark:text-lightMode-primary md:text-base">
        <button className="sign-up hidden md:flex items-center justify-center p-2 bg-lightMode-primary dark:bg-darkMode-primary rounded-lg md:py-[10px] md:px-[26px]">Login</button>
        <button className="sign-in flex items-center justify-center p-2 bg-lightMode-primary dark:bg-darkMode-primary rounded-lg md:py-[10px] md:px-[26px]">Sign In</button>
    </div>
</div>
  )
}

export default Header