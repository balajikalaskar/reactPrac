import React from "react";
import {
  BrowserRouter,
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Home from "../components/Home";
import Contact from "../components/Contact";
import About from "../components/About";
import MainLayout from "../Layout/MainLayout";

const AppRoutes = () => {
 

    const router = createBrowserRouter([
        {
            path: '/',
            element: <MainLayout/>,
            children: [
                {
                    path: 'home',
                    element: <Home/>
                },
                {
                    path: 'about',
                    element: <About/>
                },
                {
                    path: 'contact',
                    element: <Contact/>
                }
            ]
                
            

        }
    ])

  return <RouterProvider router={router} />
};

export default AppRoutes;
