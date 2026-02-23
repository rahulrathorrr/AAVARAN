import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import ErrorPage from './Components/ErrorPage'
import Home from './Pages/Home'
import Services from './Pages/Services'
import HowWeWork from './Pages/HowWeWork'

import Insights from './Pages/Insights'
import Careers from './Pages/Careers'
import Contact from './Pages/Contact'
import Industries from './Pages/Industries'
import PrivacyPolicy from './Pages/PrivacyPolicy'
import TermsOfService from './Pages/TermsOfService'

const App = () => {
  const router= createBrowserRouter([
    {
    path: '/',
    element: <AppLayout/>,
    errorElement: <ErrorPage/>,
    children:[
      {
        path:'/',
        element: <Home/>
      },
      {
        path:'/services',
        element: <Services/>
      },
      {
        path:'/how-we-work',
        element: <HowWeWork/>
      },
      {
        path:'/industries',
        element: <Industries/>
      },
      {
        path:'/insights',
        element: <Insights/>
      },
      {
        path:'/careers',
        element: <Careers/>
      },
      {
        path:'/contact',
        element: <Contact/>
      },
      {
        path:'/privacy-policy',
        element: <PrivacyPolicy/>
      },
      {
        path:'/terms-and-conditions',
        element: <TermsOfService/>
      },
    ]
    }

  ])
  return (
    <div>
     <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App