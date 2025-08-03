
// // // import React from 'react';

// // // const Register = () => {
// // //     return (
// // //         <div>
// // //            <form>

// // // {/* email */}
// // // <div className="join">
// // //   <div>
// // //     <label className="input validator join-item">
// // //       <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
// // //         <g
// // //           strokeLinejoin="round"
// // //           strokeLinecap="round"
// // //           strokeWidth="2.5"
// // //           fill="none"
// // //           stroke="currentColor"
// // //         >
// // //           <rect width="20" height="16" x="2" y="4" rx="2"></rect>
// // //           <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
// // //         </g>
// // //       </svg>
// // //       <input type="email" placeholder="mail@site.com" required />
// // //     </label>
// // //     <div className="validator-hint hidden">Enter valid email address</div>
// // //   </div>

// // // </div>
// // // <br/>
// // // {/* password */}

// // // <label className="input validator">
// // //   <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
// // //     <g
// // //       strokeLinejoin="round"
// // //       strokeLinecap="round"
// // //       strokeWidth="2.5"
// // //       fill="none"
// // //       stroke="currentColor"
// // //     >
// // //       <path
// // //         d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"
// // //       ></path>
// // //       <circle cx="16.5" cy="7.5" r=".5" fill="currentColor"></circle>
// // //     </g>
// // //   </svg>
// // //   <input
// // //     type="password"
// // //     required
// // //     placeholder="Password"
// // //     minlength="8"
// // //     pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
// // //     title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
// // //   />
// // // </label>
// // // <p className="validator-hint hidden">
// // //   Must be more than 8 characters, including
// // //   <br />At least one number <br />At least one lowercase letter <br />At least one uppercase letter
// // // </p>
// // // <br/>

// // // <input className='btn btn-accent ' type="submit" value="Submit" />

// // //            </form>
// // //         </div>
// // //     );
// // // };

// // // export default Register;





// // // // signup
// // // import React, { use } from 'react';
// // // import { AuthContext } from '../context/AuthContext';

// // // const Register = () => {

// // //     const {createUser} = use(AuthContext);
// // //     console.log(createUser)

// // // const handleRegister = e => {
// // // e.preventDefault();

// // // // hocce na
// // // const form = e.target;
// // // const formData = new FormData(form);
// // // // back
// // // const {email, password, ...userProfile} = Object.fromEntries(formData.entries());


// // // // const email = formData.get('email')
// // // // const password = formData.get('password')



// // // console.log(email, password, userProfile);

// // // // create user in the firebase
// // // createUser(email, password)
// // // .then(result =>{

// // //     console.log(result.user);
// // // })
// // // .catch(error =>{

// // //     console.log(error)
// // // });


// // // }
// // // // hoynaend

// // //     return (

// // //         <div>
            

    
// // //     <div className="card bg-base-100  max-w-sm mx-auto shrink-0 shadow-2xl">
// // //       <div className="card-body">
// // //           <h1 className="text-5xl font-bold">Register now!</h1>

// // //         <form onSubmit={handleRegister} className="fieldset">
            
// // //           <label className="label">Name</label>
// // //           <input type="name" name='name' className="input" placeholder="Name" />

// // //           <label className="label">Email</label>
// // //           <input type="email" name='email' className="input" placeholder="" />

// // //           <label className="label">Photo</label>
// // //           <input type="text" name='photo' className="input" placeholder="Photo URL" />

         

// // //           <label className="label">Password</label>
// // //           <input type="password" name='password' className="input" placeholder="Password" />
         
// // //              <label className="label">Google Login</label>
// // //           <input type="text" name='google' className="input" placeholder="Google Login" />


// // //           <button className="btn btn-neutral mt-4">Login</button>
// // //         </form>
// // //       </div>
// // //     </div>
// // //   </div>

// // //     );
// // // };

// // // export default Register;



// // // alada



// // // // import { createUserWithEmailAndPassword } from 'firebase/auth';
// // // import React, { use } from 'react';
// // // import { Link, useNavigate } from 'react-router';
// // // import { AuthContext } from '../context/AuthContext';
// // // // import { auth } from '../firebase.init';

// // // const Register = () => {

// // // const {createUser} = use(AuthContext);

// // // const navigate = useNavigate();

// // // // console.log(userInfo)

// // // const handleRegister = e =>{
// // // e.preventDefault();
// // // const name = e.target.name.value;
// // // const email = e.target.email.value;
// // // const password = e.target.password.value;


// // // console.log(name, email, password);

// // // // lagbena
// // // // create user
// // // // createUserWithEmailAndPassword(auth, email,password)
// // // // .then(result =>{

// // // //   console.log(result);
// // // // })
// // // // .catch(error =>{

// // // //   console.log(error)
// // // // })

// // // createUser(email, password)

// // // .then(result =>{

// // //   console.log(result);
// // //   navigate('/')
// // // })
// // // .catch(error =>{

// // //   console.log(error)
// // // })


// // // }


// // //   return (


// // //     <div>
      
// // // <div className="card bg-base-100 mx-auto  mt-10 max-w-sm shrink-0 shadow-2xl">

// // //          <h1 className="text-3xl text-center font-bold">Register now!</h1>
// // //       <div className="card-body">
// // //         <form onSubmit={handleRegister} className="">

// // //           <label className="label">Name</label>
// // //        <input type="name" name='name' className="input" placeholder="Name" />

// // //           <label className="label">Email</label>
// // //           <input type="email" name='email' className="input" placeholder="Email" />

// // //           <label className="label">Password</label>
// // //           <input type="password" name='password' className="input" placeholder="Password" />

// // //              <label className="label">Photo</label>
// // //           <input type="text" name='photo' className="input" placeholder="Photo URL" />

// // //           <label className="label">Google</label>
// // //           <input type="text" name='google' className="input" placeholder="Google Login" />
          
// // //           <button className="btn btn-neutral mt-4">Login</button>
// // //         </form>
// // //         <p>Already have an account? Please <Link className='text-blue-400 underline' to='/login'> Login </Link></p>
// // //       </div>
// // //     </div>


// // //     </div>
// // //   );
// // // };

// // // export default Register;





// // import React from 'react';
// // import { Link } from 'react-router';

// // const Register = () => {

// // const handleRegister = e => {
// // e.preventDefault();



// // }

  
// //   return (
// //     <div>
      
// // <div className="card bg-base-100 mx-auto mt-10 w-full max-w-sm shrink-0 shadow-2xl">
// //           <h1 className="text-3xl text-center font-bold">Register now!</h1>
// //       <div className="card-body">
// //         <form onSubmit={handleRegister} className="form">
// //           <label className="label">Email</label>
// //           <input type="email" name='email' className="input" placeholder="Email" />
// //           <label className="label">Password</label>
// //           <input type="password" name='password' className="input" placeholder="Password" />
// //           <div><a className="link link-hover">Forgot password?</a></div>
// //           <button className="btn btn-neutral mt-4">Login</button>
// //         </form>
// //         <p>Already Have an Account? Please <Link className='text-blue-500 underline' to="/login">Login</Link></p>
// //       </div>
// //     </div>



// //     </div>
// //   );
// // };

// // export default Register;





// import React, { use } from 'react'
// // import { AuthContext } from '../context/AuthContext'
// import { AuthContext } from '../context/AuthContext'
// // import Swal from 'sweetalert2'
// import { useNavigate } from 'react-router'
// import Swal from 'sweetalert2'

// const Register = () => {
//   const { createUser, setUser, updateUser } = use(AuthContext)
//   const navigate = useNavigate()

//   const handleSignUp = e => {
//     e.preventDefault()
//     const form = e.target
//     const formData = new FormData(form)

//     const { email, password, name, photo } = Object.fromEntries(
//       formData.entries()
//     )

//     // create user in the firebase
//     createUser(email, password).then(result => {
//       console.log(result.user)
//       updateUser({ displayName: name, photoURL: photo })
//         .then(() => {
//           setUser({ ...result?.user, displayName: name, photoURL: photo })
//           Swal.fire({
//             icon: 'success',
//             title: 'Your account is created.',
//             showConfirmButton: false,
//             timer: 1500,
//           })
//           navigate('/')
//         })
//         .catch(error => {
//           console.log(error)
//         })
//     })
//   }

//   return (
//     <div className='card bg-base-100 max-w-sm mx-auto shrink-0 shadow-2xl my-12'>
//       <div className='card-body'>
//         <h1 className='text-5xl font-bold'>Sign Up now!</h1>
//         <form onSubmit={handleSignUp} className='fieldset'>
//           <label className='label'>Name</label>
//           <input type='text' name='name' className='input' placeholder='Name' />

//           <label className='label'>photo</label>
//           <input
//             type='text'
//             name='photo'
//             className='input'
//             placeholder='Photo URL'
//           />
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
//           <button className='btn btn-neutral mt-4'>Sign up</button>
//         </form>
//       </div>
//     </div>
//   )
// }

// export default Register













// sinup


import React, { use } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../context/AuthContext';
import Swal from 'sweetalert2';
import SocialLogin from './SocialLogin';


const Register = () => {

  // extra sign
  // const {createUser} = use(AuthContext)
  // extra sign end

const {createUser} = use(AuthContext);
console.log(createUser)  
// profile
const navigate = useNavigate();
// profile

const handleRegister = e => {
e.preventDefault();
const form = e.target;
const formData = new FormData(form);

// db //date
const {email, password, ...restFormData} = Object.fromEntries(formData.entries());


// db end //date

// console.log(email, password, userProfile);

// create user in the firebase
createUser(email, password)
.then(result =>{

  console.log(result.user);
// navigate('/profile')
navigate('/')

  // date

const userProfile ={
email,
...restFormData,
creationTime: result.user?.metadata?.creationTime,
lastSignInTime: result.user?.metadata?.lastSignInTime,

}

  // 56-5-4-4min
  // dateend

  // save user in the profile info db
  fetch('https://studyserver-phi.vercel.app/users', {

    method: 'POST',
    headers: {
      'content-type' : 'application/json'
    },
    body: JSON.stringify(userProfile)

  })

  .then(res => res.json())
  .then(data =>{
    if(data.insertedId){

Swal.fire({
  position: "top-end",
  icon: "success",
  title: "Your account has created",
  showConfirmButton: false,
  timer: 1500
});

    }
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
          <h1 className="text-3xl text-center font-bold">Register now!</h1>
      <div className="card-body">
        <form onSubmit={handleRegister} className="form">
          <label className="label">Name</label>
          <input type="text" name='name' className="input" placeholder="Name" />
          <label className="label">Photo URL</label>
          <input type="text" name='photo' className="input" placeholder="Photo URL" />
    
          <label className="label">Email</label>
          <input type="email" name='email' className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" name='password' className="input" placeholder="Password" />
          
          {/* <button className="btn btn-neutral mt-4">Register</button> */}

  <button className="btn btn-primary text-black mt-4">Register</button>
        </form>

       {/* <SocialLogin></SocialLogin> */}
       <SocialLogin></SocialLogin>

        <p>Already Have an Account? Please <Link className='text-blue-500 underline' to="/login">Login</Link></p>
      </div>
    </div>



    </div>
  );
};

export default Register;

// m-56-5-3(5)
