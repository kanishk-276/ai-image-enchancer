import './App.css'
import Home from './components/Home'
import Welcome from './components/Welcome'
import {Route,Routes} from 'react-router-dom'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Welcome />} />
      <Route path='/home' element={<Home />} />
    </Routes>
  )
}



export default App
