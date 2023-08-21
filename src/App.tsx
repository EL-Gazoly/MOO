import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';


function App() {


  return (
    <div className=' w-screen h-screen bg-lightMode-larage overflow-y-auto bg-cover bg-no-repeat dark:bg-darkMode-larage'>
      <div className='m-0 p-0'>
      <Router>
        <Routes>
          <Route path='/' element={<Landing />} />
        </Routes>
      </Router>
      </div>
      <div className=' bottom-0'>
        

      </div>
    </div>
  )
}

export default App
