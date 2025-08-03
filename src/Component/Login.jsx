import React, { use } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../context/AuthContext';

import SocialLogin from './SocialLogin';


const Login = () => {

const {signInUser} = use(AuthContext);
// profile
const navigate = useNavigate();
// profile end

const handleLogin = e =>{
e.preventDefault();

const form = e.target;
const email = form.email.value;
const password = form.password.value;

console.log(email,password)
// const formData = new FormData(form);

// firebase  send
signInUser(email,password)
.then(result =>{
  console.log(result.user)
navigate('/profile')
  const signInInfo = {
 email,

 lastSignInTime: result.user?.metadata?.lastSignInTime   //kat te hobe
  }
  // update last login
fetch('https://studyserver-phi.vercel.app/users',{
  method: 'PATCH',
  Headers: {

    'content-type' : 'application/json'

  },
  body: JSON.stringify(signInInfo)

})
.then(res => res.json())
.then(data =>{

  console.log(data)
})

})
.catch(error =>{
  console.log(error)
})

}
  
    return (
        <div>
 

    <div className="card bg-base-100 mx-auto mt-10 w-full max-w-sm shrink-0 shadow-2xl">
          <h1 className="text-3xl text-center font-bold">Login now!</h1>
      <div className="card-body">
        <form onSubmit={handleLogin} className="form">
          <label className="label">Email</label>
          <input type="email" className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" className="input" placeholder="Password" />
          {/* <div><a className="link link-hover">Forgot password?</a></div> */}
          <button className="btn btn-neutral mt-4">Login</button>
        </form>
        <p>New to this site? Please <Link className='text-blue-500 underline' to="/register"> Register</Link></p>
      </div>
        <SocialLogin></SocialLogin>
    </div>
  </div>

  

    );
};

export default Login;




// import { use } from 'react'
// // import { AuthContext } from './context/AuthContext'
// import { AuthContext } from '../context/AuthContext'
// import Swal from 'sweetalert2'
// import { useLocation, useNavigate } from 'react-router'

// const Login = () => {
//   const { signIn } = use(AuthContext)
//   const location = useLocation()
//   const navigate = useNavigate()
//   const handleSignIn = e => {
//     e.preventDefault()
//     const form = e.target
//     const email = form.email.value
//     const password = form.password.value

//     // firebase sign in send
//     signIn(email, password)
//       .then(result => {
//         console.log(result.user)
//         Swal.fire({
//           icon: 'success',
//           title: 'Login Successful!',
//           showConfirmButton: false,
//           timer: 1500,
//         })
//         navigate(`${location.state ? location.state : '/'}`)
//       })
//       .catch(err => {
//         console.log(err)
//       })
//   }

//   return (
//     <div className='card bg-base-100 max-w-sm mx-auto shrink-0 shadow-2xl my-12'>
//       <div className='card-body'>
//         <h1 className='text-5xl font-bold'>Sign In now!</h1>
//         <form onSubmit={handleSignIn} className='fieldset'>
//           <label className='label'>Email</label>
//           <input
//             type='email'
//             name='email'
//             className='input'
//             placeholder='Email'
//           />
//           <label className='label'>Password</label>
//           <input
//             type='password'
//             name='password'
//             className='input'
//             placeholder='Password'
//           />
//           <div>
//             <a className='link link-hover'>Forgot password?</a>
//           </div>
//           <button className='btn btn-neutral mt-4'>Sign in</button>
//         </form>
//       </div>
//     </div>
//   )
// }

// export default Login

