import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  const linkClasses = ({ isActive }) =>
    `px-4 py-2 rounded-lg transition-colors duration-300 ${
      isActive
        ? 'bg-blue-200 text-white shadow-md'
        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
    }`;
  return (
    <nav className='bg-gray-900 shadow-md rounded-2xl'>
      <div className="text-xl font-bold text-white tracking-wide">
          Notes<span className="text-blue-400">App</span>
      </div>
      <div className='flex flex-row gap-4 pb-2.5 mt-2 place-content-evenly'>
      <NavLink className={linkClasses}
      to={"/"}
      >
        Home
      </NavLink>
      <NavLink className={linkClasses}
      to={"/pastes"}
      >
        Notes
      </NavLink>
    </div>
    </nav>
  )
}

export default Navbar
