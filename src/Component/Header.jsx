import React, { use, useContext } from 'react';
import { NavLink } from 'react-router';
import Create from './create/Create';
import { AuthContext } from '../context/AuthContext';
import Dark from './Dark/Dark';

const Header = () => {

  // signin/logout //extra
const {user,signOutUser} = use(AuthContext);
// const {user, logout} = useContext(AuthContext);

const handleSignOut = () =>{
signOutUser()
.then( () =>{

  console.log('signout')

})
.catch(error  => {
  console.log(error)
});


}


    const links = <>
   
 
      <li><NavLink to="/">Home</NavLink></li>

      <li><NavLink to="/login">Login</NavLink></li>
      <li><NavLink to="/register">Register</NavLink></li>
      {/* <li><NavLink to="/pending">Pending Asignments </NavLink></li> */}
      <li><NavLink to="/pendingdetails">Pending Asignments </NavLink></li>
        <li><NavLink to='/asignmentpage'> Assignments Page </NavLink></li>
      <li><NavLink to="/MySubmit">MySubmit</NavLink></li>




      {/* <li><NavLink to={`/myaddedas/${user?.email}`}>My Added Assignment</NavLink></li> */}



      <li>
                  <details>
          <summary>Profile Picture</summary>
          <ul className="p-2">
            <li><NavLink to='/AddAsignment'>Create Assignments</NavLink></li>
            <li><NavLink to='/asignmentpage'> Attempt Assignments</NavLink></li>



            {/* <li><NavLink to='/viewdetails'>My Attempted Assignments</NavLink></li> */}
          </ul>
        </details>
       
      </li>
     
  
    </>

    return (
        <div>
          <div className="navbar bg-pink-100 shadow-sm h-20 mt-10">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        {/* <li><a>Item 1</a></li>
        <li>
          <a>Parent</a>
          <ul className="p-2">
            <li><a>Submenu 1</a></li>
            <li><a>Submenu 2</a></li>
          </ul>
        </li>

        <li><a>Item 3</a></li> */}

{links}

      </ul>
    </div>
  
      <div>
      
     
     <a className="btn btn-ghost text-xl">  
      <img className='rounded-full h-15 w-15' src="https://i.ibb.co/bM62TzLp/str5.jpg" alt="" />
          <span className='text-pink-700'>Stu</span><span className='text-pink-600'>Dy</span>
      </a>
  
    </div>


  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      {/* <li><a>Item 1</a></li>
      <li>
        <details>
          <summary>Parent</summary>
          <ul className="p-2">
            <li><a>Submenu 1</a></li>
            <li><a>Submenu 2</a></li>
          </ul>
        </details>
      </li>
      <li><a>Item 3</a></li> */}

{links}

    </ul>
  </div>

<Dark></Dark>

  <div className="navbar-end">
{

user ? <div className='flex items-center gap-3'><button onClick={handleSignOut} className='btn'>Sign Out</button>
<div>

<img className='h-10 w-10 rounded-full' src={user?.photoURL} alt="" /></div>

</div> :
<>
   <NavLink to="/register">Register</NavLink>
   <NavLink to="/login">Login</NavLink>

</>

}
  </div>
</div>  




        </div>
    );
};

export default Header;