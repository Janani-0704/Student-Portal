import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import React from 'react'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
// import Navbar from '../Navbar.jsx'
import Languages from './Languages.jsx'
import Courses from './Courses.jsx'
import App1 from './App1.jsx'
import Loginpage from './Loginpage.jsx'
import Signuppage from './Signuppage.jsx'
import Welcome from './Welcome.jsx'
import Courseview from './Courseview.jsx'
import Studentprofile from './Studentprofile.jsx'
import AIexam1 from './AIexam1.jsx'
import Enroll from './Enroll.jsx'
import Forum from './Forum.jsx'

const router = createBrowserRouter([
      {
        path:'/',
        element:<App/>
      },
      {
       path:'/Languages',
        element:<Languages/>
      },
      {
        path:'/Courses',
        element:<Courses/>
      },
      {
        path:'/Loginpage',
        element:<Loginpage/>
      },
      {
        path:'/Signuppage',
        element:<Signuppage/>
      },
      {
        path:'/Welcome',
        element:<Welcome/>
      },
      {
        path:'/Courseview',
        element:<Courseview/>
      },
      {
        path:'/Studentprofile',
        element:<Studentprofile/>
      },
      {
        path:'/AIexam1',
        element:<AIexam1/>
      },
      {
        path:'/Enroll',
        element:<Enroll/>
      },
      {
        path:'/Forum',
        element:<Forum/>
      }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>
)
