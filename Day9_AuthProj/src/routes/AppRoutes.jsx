import React from 'react'
import {createBrowserRouter, Navigate, RouterProvider} from 'react-router'
import AuthLayout from '../layouts/AuthLayout'
import Login from '../pages/Login'
import Register from '../pages/Register'
import MainLayout from '../layouts/MainLayout'
import ProtectedRoute from './ProtectedRoute'

const AppRoutes = () => {
  console.log("approutes")
    const router = createBrowserRouter ([
        {
            path: '/',
            element: <AuthLayout/>,
            children: [
                {
                    index: true,
                    element: <Navigate to="/login" replace />
                },
                {
                    path: 'login',
                    element: <Login/>
                },
                {
                    path: 'register',
                    element: <Register/>
                }
            ]
        },
        {
            path: '/main',
            element: <ProtectedRoute/>,
            children: [{
                path: '',
                element: <MainLayout/>
            }]
        }
    ])

    return <RouterProvider router={router} />

}

export default AppRoutes
