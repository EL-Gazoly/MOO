import Logo from '../../assets/icons/logo.svg';
import DarkLogo from '../../assets/icons/dark-logo.svg';
import { useTheme } from '../../contexts/ThemeContext';

const Header = () => {
    const { isDarkMode } = useTheme();

    return (
        <div className="heading w-full flex flex-wrap items-center py-8 px-4 justify-between font-k2d">
            <div className="logo w-32 h-11 md:w-[151px] md:h-14 xl:ml-28">
                <img src={isDarkMode ? DarkLogo : Logo} alt="logo" className='' />
            </div>
            <div className="hidden sign-buttons md:flex item-center gap-x-3 uppercase text-white dark:text-lightMode-primary md:text-base xl:mr-28">
                <button className="sign-up flex items-center justify-center p-2 bg-lightMode-primary dark:bg-darkMode-primary rounded-lg md:py-[10px] md:px-[26px]">Login</button>
                <button className="sign-in flex items-center justify-center p-2 bg-lightMode-primary dark:bg-darkMode-primary rounded-lg md:py-[10px] md:px-[26px]">Sign In</button>
            </div>
            <div className="md:hidden dropdown dropdown-bottom dropdown-end">
                <label tabIndex={0} className="btn m-1 text-darkMode-primary bg-lightMode-primary dark:bg-darkMode-primary dark:text-lightMode-primary font-k2d">Sign option</label>
                <ul tabIndex={0} className="dropdown-content text-darkMode-primary bg-lightMode-primary dark:bg-darkMode-primary dark:text-lightMode-primary z-[1] menu p-2 shadow rounded w-52 font-k2d">
                    <li className='p-2'>Sign In</li>
                    <li className='border-b border-gray-300'></li>
                    <li className='p-2'>Login</li>
                </ul>
            </div>
        </div>
    );
}

export default Header;
