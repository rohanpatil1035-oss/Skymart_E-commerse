import React, { useContext } from 'react'
import { Navigate, Outlet } from 'react-router'
import { MyStore } from '../context/MyContext'

const PrivateRoute = () => {
  let {loggedUser} = useContext(MyStore)
  if(loggedUser){
    return <Outlet/>
  }
  return <Navigate to={'/'}/>
  
}

export default PrivateRoute
