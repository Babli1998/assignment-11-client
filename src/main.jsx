




import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'


import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import MainLayout from './layout/MainLayout.jsx';
import Home from './Component/Home.jsx';
import Login from './Component/Login.jsx';


import Register from './Component/Register.jsx'
import AuthProvider from './context/AuthProvider.jsx';
import AsignmentPage from './Component/asignment/AsignmentPage.jsx';
import AsDetails from './Component/details/AsDetails.jsx';

import UpdateAs from './Component/update/UpdateAs.jsx';
import Users from './Component/user/Users.jsx';
import ViewDetails from './Component/asignment/view/ViewDetails.jsx';
import Profile from './Component/profile/Profile.jsx';
import PrivateRoute from './routes/PrivateRoute.jsx';
import Pending from './Component/pending/Pending.jsx';
import AddAsignment from './Component/create/AddAsignment.jsx';
import MySubmit from './Component/submit/MySubmit.jsx';
import Error from './Component/Error.jsx';
import PendingDetails from './Component/pending/PendingDetails.jsx';

import AssignmentDetails from './Component/asignment/view/AssignmentDetails.jsx';





const router = createBrowserRouter([
  {
    path: "/",
   Component:MainLayout,errorElement: <Error></Error>,
   
   children: [
    {
      index:true,

      // con
      // loader: () => axios('https://studyserver-phi.vercel.app/studys'),
     Component: Home
    },
    
    {
      path: 'login',
      Component:Login
    },

    {
      path:'register',
      Component:Register
      
    },

    // con
    // {
    //   path:'study',
    //   loader: ({params}) => axios(`https://studyserver-phi.vercel.app/studys/${params.id}`),

    //   Component:StudyDetails,
      
    // },

    // {
    //   path:'myaddedas/:email',
    //     loader: ({params}) => axios(`https://studyserver-phi.vercel.app/studys/${params.email}`),
    //   Component:MyAddedAs
    //   // element: <PrivateRoute><MyAddedAs></MyAddedAs></PrivateRoute>
      
    // },

    {
      path:'asignmentpage',
      loader: ()=>fetch('https://studyserver-phi.vercel.app/studys'), 
      // loader: ()=> fetch('https://studyserver-phi.vercel.app/studys'), 
      Component:AsignmentPage
      
    },

    // view/p/asdetails
    {
      path:'/study/:id',
     Component:AsDetails
          // loader: ({params}) => fetch(`https://studyserver-phi.vercel.app/studys/${params.id}`),
      
    },

    {
      path:'assignment-details',
      Component:AssignmentDetails
      
    },

    // view/p/s
    // {
    //   path:'study/:id',

    //   loader: ({params}) => fetch(`https://studyserver-phi.vercel.app/studys/${params.id}`),
    
    //   Component:AsDetails
      
    // },

    {
      path:'updateAs/:id',
      loader: ({params}) => fetch(`https://studyserver-phi.vercel.app/studys${params.id}`),
      Component:UpdateAs
      
    },
    {
      path:'users',
      loader: ()=> fetch('https://studyserver-phi.vercel.app/users'),
      Component:Users
      
    },

    // view details
    {
      path:'/viewdetails/:id',
      Component:ViewDetails
      
    },
   
    {
      path:'profile',
      Component:Profile,
      // element: <PrivateRoute><Profile></Profile></PrivateRoute>
    },
   

    // / ata alada kore likte hobe// main pending kaj hobe
// https://studyserver-phi.vercel.app/pending
// loader dite hobe


//thik nai
    {
      path:'pending',
     loader:() => fetch('https://studyserver-phi.vercel.app/pending'),

    //  loader:() => fetch('https://studyserver-phi.vercel.app/study'),
      Component: Pending

      // element:<PrivateRoute><Pending></Pending></PrivateRoute>
      
    },

    // {
    //   path:'pending',
    //  loader:() => fetch('https://studyserver-phi.vercel.app/pending'),
    //   Component: Pending

    //   // element:<PrivateRoute><Pending></Pending></PrivateRoute>
      
    // },
   

    //thik
    {
      path:'/AddAsignment',
      Component:AddAsignment
      
    },
   
    {
      path:'MySubmit',
      Component:MySubmit
      
    },
   
    {
      path:'*',
      Component:Error

      // element:Error
      
    },
   
    //thik
    {
      path:'pendingdetails',
      Component:PendingDetails
      
    },
   
    // {
    //   path:'modal',
    //   Component:PModal
      
    // },



    // {
    //   path:
    //   Component:
      
    // },
   






   ]
  },
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
   <AuthProvider> <RouterProvider router={router} /></AuthProvider>

    {/* <AuthProvider><RouterProvider router={router} /></AuthProvider> */}
  </StrictMode>,
)

// 51-2-5:30
// website
// https://study-hive-80e6f.web.app/
// https://www.npmjs.com/package/framer-motion


// con 8-22min

// https://i.ibb.co/5xT1ZJPh/a1.jpg



// json


// {
//   "_id": "...",
//   "assignmentId": "...",
//   "userEmail": "...",
//   "googleDoc": "...",
//   "quickNote": "...",
//   "status": "pending" or "completed",
//   "obtainedMarks": 90,
//   "feedback": "Good effort!",
//   "title": "Assignment Title",
//   "totalMarks": 100
// }


// ata alada kore likte hobe// main pending kaj hobe
// https://studyserver-phi.vercel.app/pending