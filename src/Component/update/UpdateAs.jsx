
import React from 'react';
import { use } from 'react';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';
import { AuthContext } from '../../context/AuthContext';
import Example from '../date/date';

const UpdateAs = () => {

     const {user} = use(AuthContext)

    const {name,title,level,mark,_id,photo,date,email} = useLoaderData();
   
    console.log(name,title,email)

    const handleUpdate = e =>{

        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const updateAs = Object.fromEntries(formData.entries())
        console.log(updateAs)
        // send update study data db
        fetch(`https://studyserver-phi.vercel.app/studys/${_id}`, {

            method: 'PUT',
            headers:{
                'content-type' : 'application/json'
            },

            body: JSON.stringify(updateAs)


        })
        .then(res => res.json())
        .then(data =>{
            if(data.modifiedCount){


                Swal.fire({
  position: "top-end",
  icon: "success",
  title: "Your updated has been saved",
  showConfirmButton: false,
  timer: 1500
});
            }

            // console.log(data)
        })

    }

    return (
        <div>
            <h1>Update Asignment</h1>

              <div className='p-12 text-center'>
          <div className='text-center text-3xl'>Update Assignment</div>
            
<form onSubmit={handleUpdate}>

<div className='grid grid-cols-1 md:grid-cols-2 gap-1'>

<fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
 

  <label className="label">Title</label>
  <input type="text" name='title' className="input w-full" placeholder="Title Name" />

 
</fieldset>


<fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
 

  {/* <label className="label">assignment difficulty level</label>
  <input type="text" id='level' name='level' className="input w-full" placeholder="assignment difficulty level(easy, medium, hard) 
" /> */}

  <label for="cars">Assignment difficulty level(easy, medium, hard):</label>
  <select id="cars" name="cars">
    <option value="volvo">easy</option>
    <option value="saab">medium</option>
    <option value="fiat">hard</option>
   
  </select>
  {/* <input type="submit"></input> */}

</fieldset>

<fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
 

  {/* <label className="label">Date</label>
  <input type="date" name='date' className="input w-full" placeholder="Date" /> */}

<Example></Example>
 
</fieldset>



<fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">


  <label className="label">Description</label>
  <input type="text" name='description' className="input w-full" placeholder="Description" />

 
</fieldset>

<fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">


  <label className="label">Mark</label>
  <input type="text" name='mark' className="input w-full" placeholder="Mark" />

 
</fieldset>




<fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">


  <label className="label"> Email </label>
  <input type="text" defaultValue={user.email} name='email ' className="input w-full" placeholder="Email " />
  {/* <input type="text" defaultValue={user.email} name='email ' className="input w-full" placeholder="Email " /> */}

 
</fieldset>


<fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
 

  <label className="label">Name</label>
  <input type="text" defaultValue={user.displayName} name='name' defaultValue={name} className="input w-full" placeholder=" Name" />
  {/* <input type="text" defaultValue={user.displayName} name='name' className="input w-full" placeholder=" Name" /> */}

 
</fieldset>

<fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
 

  <label className="label">Photo</label>
  <input type="text" name='photo' className="input w-full" placeholder=" Photo URL" />

 
</fieldset>


</div>

<br/>
<input type="submit" className='btn w-full' value="Update Assignment" />
</form>

        </div>
            
        </div>
    );
};

export default UpdateAs;