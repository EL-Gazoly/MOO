import './App.css'
import { useTheme } from './contexts/ThemeContext.tsx'

function App() {
  
  const { toggleDarkMode } = useTheme();
  

  

  return (
    <div className=' w-screen h-screen  bg-lightMode-larage bg-cover bg-no-repeat dark:bg-darkMode-larage'>
     <h1 className="text-3xl font-bold underline text-cyan-600 dark:text-black cursor-pointer"
      onClick={toggleDarkMode}
     >
      it Works
    </h1>
    </div>
  )
}

export default App
