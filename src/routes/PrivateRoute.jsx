

// import React, { use } from 'react';

// import { Navigate, useLocation } from 'react-router';
// import { AuthContext } from '../context/AuthContext';


// const PrivateRoutes = ({children}) => {

//     const {user, loading} = use(AuthContext);

// //     //    dashboard
//         const location = useLocation()
        
//        console.log(location.pathname);
// // // end
//      if(loading){

//         return <span className="loading loading-spinner text-error"></span>
//      }

//     if(!user){
//     if(user && user?.email){
//        return <Navigate state={location?.pathname} to="/login"></Navigate>
//        return <Navigate state={location?.pathname} to="/register"></Navigate>

//     }

// };
//     return children;


// };


// export default PrivateRoutes;


import React, { use } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Navigate } from 'react-router';

const PrivateRoute = ({children}) => {
 const {user, loading} = use(AuthContext);

 if(loading){
return   <span className="loading loading-spinner text-error"></span>

 }

 if(!user){
return <Navigate to="/login"></Navigate>

 }



    
};

export default PrivateRoute;