import React from 'react'
import { useSelector } from 'react-redux'
import Login from '../componetns/Login'
import Register from '../componetns/Register'

const AuthPage = () => {

 const {toggle} =  useSelector((state)=> state.Toggle)
  return (
    <div className='h-screen flex items-center justify-center'>
      
      {
       toggle ? <Login/> : <Register/>
      }
    </div>
  )
}

export default AuthPage