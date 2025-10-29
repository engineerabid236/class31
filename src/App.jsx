import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/shared/Navbar'
import Footer from './components/shared/Footer'
import Products from './components/shared/shop/Products'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
    <Navbar/>
    <div className=''>
      <Products/>
    </div>
    <Footer/>
   </div>
  )
}

export default App
