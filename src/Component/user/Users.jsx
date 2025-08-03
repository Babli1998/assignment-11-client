

import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';


const Users = () => {

    const initialUsers = useLoaderData();
    const [users, setUsers] = useState(initialUsers); 

    // delete
    const handleDelete = (id) =>{

        Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {

    fetch(`https://studyserver-phi.vercel.app/users/${id}`,{

        method:"DELETE"
    })
    .then( res => res.json() )
.then(data =>{
if(data.deletedCount){
const remainingUsers = users.filter(user => user._id !== id);
setUsers(remainingUsers);

Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
    });

}
    console.log(data)
})



    
  }
});

    }


    return (
        <div>
            <h2 className='text-3xl'> Users: {users.length} </h2>
            <div className="overflow-x-auto">
  <table className="table">
    {/* head */}
    <thead>
      <tr>
        <th>
          {/* <label>
            <input type="checkbox" className="checkbox" />
          </label> */}

        {index + 1}

        </th>
        <th>Name</th>
        <th>Job</th>
        <th>Favorite Color</th>
        <th></th>
      </tr>
    </thead>
    <tbody>
      {/* row 1 */}
      {
        users.map((user, index ) => <tr key={user._id}>
        <th>
          <label>
            <input type="checkbox" className="checkbox" />
          </label>
        </th>
        <td>
          <div className="flex items-center gap-3">
            <div className="avatar">
              <div className="mask mask-squircle h-12 w-12">
                <img
                  src={user.photo}
                  alt="Avatar Tailwind CSS Component" />
              </div>
            </div>
            <div>
              <div className="font-bold">{user.name}</div>
              <div className="text-sm opacity-50">{user.date}</div>
            </div>
          </div>

 
        </td>
        <td>
          Zemlak, Daniel and Leannon
          <br />
          <span className="badge badge-ghost badge-sm">Desktop Support Technician</span>
        </td>
        <td>{user.email}</td>
        <th>
          <button className="btn t btn-xs">v</button>
          <button className="btn b btn-xs">E</button>
          <button onClick={ ()=> handleDelete(user._id)} className="btn btn-xs">X</button>
        </th>
      </tr> )
      }
   
    
    </tbody>
  
 
  </table>
</div>


        </div>
    );
};

export default Users;