import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router'

const PublicRouter = ({children}) => {

   const {users} =  useSelector((state) => state.Auth)

   if(users){
    return <Navigate to="/home"/>
   }
  return children
}

export default PublicRouter