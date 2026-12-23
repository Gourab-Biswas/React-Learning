
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Api from './Pages/Api'
import Pagination from './Pages/Pagination'
import InfiniteScroll from './Pages/InfiniteScroll'

const App = () => {

  

  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/api' element={<Api/>}/> 
        <Route path='/pagi' element={<Pagination/>}/> 
        <Route path='/infi' element={<InfiniteScroll/>}/> 
      </Routes>
    </div>
  )
}

export default App