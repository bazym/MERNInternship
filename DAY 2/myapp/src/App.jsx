import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Home from './components/Home'
import Navbar from './components/Navbar'
import Add from './components/Add'
import { Route, Routes } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
      <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>}></Route>
      <Route path="/add" element={<Add/>}></Route>

    </Routes>
   </>
   )
}

export default App