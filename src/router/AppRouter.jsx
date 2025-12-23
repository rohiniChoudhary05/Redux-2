import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router";
import AuthPage from '../pages/AuthPage';
import Home from '../pages/Home';
import Users from '../pages/Users';
import PublicRouter from '../componetns/PublicRouter';
import ProtectedRouter from '../componetns/ProtectedRouter';
const AppRouter = () => {
  return (
     <Routes>
      <Route path='/' element={<PublicRouter>
        <AuthPage/>
      </PublicRouter>}/>
      <Route path='/home' element= {<ProtectedRouter>
        <Home/>
      </ProtectedRouter>} />
      <Route path='/users' element={<ProtectedRouter>
        <Users/>
      </ProtectedRouter>} />
    </Routes>
  )
}

export default AppRouter