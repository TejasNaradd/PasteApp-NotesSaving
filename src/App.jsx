import { useState } from 'react'
import {createBrowserRouter, RouterProvider} from "react-router-dom"
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Pastes from './components/Pastes'
import VeiwPaste from './components/VeiwPaste'

const router=createBrowserRouter(
  [
    {
      path : "/",
      element:
      <div>
        <Navbar/>
        <Home/>
      </div>
    },
    {
      path : "/pastes",
      element:
      <div>
        <Navbar/>
        <Pastes/>
      </div>
    },
    {
      path : "/pastes/:id",
      element:
      <div>
         <Navbar/>
         <VeiwPaste/>
      </div>
    }
  ]
)

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
    <RouterProvider router={router}/>
   </div>
   
  )
}

export default App
