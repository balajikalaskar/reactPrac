import React, { useContext } from 'react'
import { Navigate, Outlet } from 'react-router'
import { AuthStore } from '../context/LoginContext'

const ProtectedRoute = () => {
    
    const {loggedInUser} = useContext(AuthStore)

    if(!loggedInUser) {
        return <Navigate to={'/'}/>
    }
    
    return (
    <Outlet/>
  )
}

export default ProtectedRoute