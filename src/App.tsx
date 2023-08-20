import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';


function App() {


  return (
    <div className=' w-screen h-screen  bg-lightMode-larage bg-cover bg-no-repeat dark:bg-darkMode-larage'>
      <Router>
        <Routes>
          <Route path='/' element={<Landing />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App
