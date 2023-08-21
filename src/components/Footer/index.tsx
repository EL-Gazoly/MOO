import Logo from '../../assets/icons/logo.svg'
import DarkLogo from '../../assets/icons/dark-logo.svg'
import { useTheme } from '../../contexts/ThemeContext'

const Footer = () => {
    const { isDarkMode } = useTheme()
  return (
    <div className=' relative flex flex-col md:flex-row w-full white-background dark:bg-lightMode-primary'>
        <div>
            <div className=' w-[167.879px] h-[54px]'>
            <img src={isDarkMode?DarkLogo :Logo} alt="logo" className='' />
            </div>
        </div>

    </div>
  )
}

export default Footer