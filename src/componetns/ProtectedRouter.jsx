import React from 'react'
import { Navigate } from 'react-router'
import { useSelector } from 'react-redux'

const ProtectedRouter = ({children}) => {
  const {users} =  useSelector((state) => state.Auth)
    if(!users) {
       return < Navigate  to="/" />
    }
  return children
}

export default ProtectedRouter