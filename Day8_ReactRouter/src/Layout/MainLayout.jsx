import React from 'react'
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router'
const MainLayout = () => {
  return (
    <div>
        This is main Layout!!!
        <Navbar></Navbar>
        <Outlet></Outlet>
    </div>
  )
}

export default MainLayout