import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex flex-row gap-6 place-content-evenly mb-5'>
        <NavLink className='text-white hover:text-gray-300' to="/">
            Home
        </NavLink>
        <NavLink className='text-white hover:text-gray-300' to="/pastes">
            Pastes
        </NavLink>
    </div>
  )
}

export default Navbar