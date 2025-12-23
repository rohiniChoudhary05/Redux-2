import React from 'react'
import { NavLink } from 'react-router'

const Navbar = () => {
  return (
    <div className=' flex  justify-between items-center  p-5  bg-black  text-white'>
      <h1 className='text-2xl'>Logo</h1>
     <div className=' flex gap-4 text-xl'>
       <NavLink  to="/home">Home</NavLink>
       <NavLink to="/users" >Users</NavLink>
     </div>
     <div className=' flex  gap-4 text-xl'>
      <h1>Cart</h1>
      <h1>Profile</h1>
     </div>

    </div>
  )
}

export default Navbar