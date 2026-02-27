import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './Nav-bar.css'

function App() {
  

  return (
    <>
       <nav className="navbar">
      <div className="logo">LOGO</div>
      <div className="links">
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </div>
      <button>Login</button>
    </nav>
 
   
    </>
  )
}

export default App
