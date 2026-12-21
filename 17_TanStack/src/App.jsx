
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Api from './Pages/Api'

const App = () => {

  

  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/api' element={<Api/>}/>
      </Routes>
    </div>
  )
}

export default App