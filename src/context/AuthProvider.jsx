
// ager con

// import { auth } from '../firebase/firebase.init'
// import { AuthContext } from './AuthContext'
// import { useEffect, useState } from 'react'

// import {
//   createUserWithEmailAndPassword,
//   onAuthStateChanged,
//   signInWithEmailAndPassword,
//   signOut,
//   updateProfile,
// } from 'firebase/auth'

// const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null)
//   const [loading, setLoading] = useState(true)

//   console.log(loading, user)

//   const createUser = (email, password) => {
//     setLoading(true)
//     return createUserWithEmailAndPassword(auth, email, password)
//   }

//   const signIn = (email, password) => {
//     setLoading(true)
//     return signInWithEmailAndPassword(auth, email, password)
//   }

//   const updateUser = updatedData => {
//     return updateProfile(auth.currentUser, updatedData)
//   }

//   const logOut = () => {
//     return signOut(auth)
//   }

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, currentUser => {
//       setUser(currentUser)
//       setLoading(false)
//     })
//     return () => {
//       unsubscribe()
//     }
//   }, [])

//   const authData = {
//     user,
//     setUser,
//     createUser,
//     logOut,
//     signIn,
//     loading,
//     setLoading,
//     updateUser,
//   }
//   return <AuthContext value={authData}>{children}</AuthContext>
// }

// export default AuthProvider








import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '../../firebase.init';
// sociallogin
const googleProvider = new GoogleAuthProvider


const AuthProvider = ({children}) => {

// extra sign
const [loading, setLoading] = useState(true);
const [user, setUser] = useState(null);
// const [loading, setLoading] = useState(true)
// extra sign end


const createUser = (email, password) =>{
// extra sign
setLoading(true);
// extra sign end
    return createUserWithEmailAndPassword(auth, email, password )

}

// login er info
const signInUser = (email, password) =>{
     setLoading(true);
    return signInWithEmailAndPassword(auth, email, password)
}

// socillogin er
const signInWithGoogle = () =>{
setLoading(true);
return signInWithPopup(auth, googleProvider)

}
// extra
const signOutUser = () =>{

    setLoading(true);
    return signOut(auth)
}


// signin/logout //extra
useEffect( () =>{
const unSubscribe = onAuthStateChanged(auth, currentUser => {

    setUser(currentUser);
    setLoading(false);
    console.log(currentUser);
    setLoading(false);
})
return () =>{
    unSubscribe();
}

}, [])

// authinfo
const userInfo = {
loading,
user,
createUser,
signInUser,
signInWithGoogle,
signOutUser

}


    return (
       <AuthContext value={userInfo}>

            {children}

       </AuthContext>
    );
};

export default AuthProvider;




