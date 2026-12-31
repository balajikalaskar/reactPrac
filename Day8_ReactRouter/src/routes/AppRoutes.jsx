import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Home from '../components/Home'
import About from '../components/About'
import Contact from '../components/Contact'

const AppRoutes = () => {
  
    let router = createBrowserRouter([
        { path: '/', element: <Home/>  },
        { path: '/about', element: <About/> },
        {  path: '/contact', element: <Contact/> }
    ])
  
    return <RouterProvider router={router} />
  
}

export default AppRoutes