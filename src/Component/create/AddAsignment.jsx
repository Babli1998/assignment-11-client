


// add //
// create asignment page/nav add korte hobe////add

import React from 'react';
import { Link, NavLink } from 'react-router';
import Swal from 'sweetalert2';
import DatePickerCom from '../date/date';
import Example from '../date/date';
import { use } from 'react';
import { AuthContext } from '../../context/AuthContext';

const AddAsignment = () => {

  // const navigate = useNavigate;
  const {user} =use(AuthContext);

    const handleAdd =e =>{


        e.preventDefault();
        const form = e.target;
      
        const formData = new FormData(form);
         const newStudy = Object.fromEntries(formData.entries())
        
        //  ami/instra
         newStudy.status ='pending'
         //  ami/instra//end
          console.log(newStudy)

// send study data to server

  fetch('https://studyserver-phi.vercel.app/studys',{
  method: 'POST',
  headers: {
    'content-type': 'application/json'
  },
  body: JSON.stringify(newStudy)

})
.then(res => res.json())
.then(data =>{
    if(data.insertedId){
        console.log()
        Swal.fire({
  title: "Added successfully!",
  icon: "success",
  draggable: true
});

// navigate('/asignmentpage')

    }

  console.log(data)
})

    }

    return (



        <div>
            
           <div>


        <div className='p-12 text-center'>
          <div className='text-center text-3xl'>Add Assignment</div>
            
<form onSubmit={handleAdd}>

<div className='grid grid-cols-1 md:grid-cols-2 gap-1'>

<fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
 

  <label className="label">Title</label>
  {/* <input type="text" name='title' defaultValue={user.displayName} className="input w-full" placeholder="Title Name" /> */}
  <input type="text" name='title' className="input w-full" placeholder="Title Name" />

 
</fieldset>

<fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
 

  {/* <label className="label">assignment difficulty level</label>
  <input type="text" id='level' name='level' className="input w-full" placeholder="assignment difficulty level(easy, medium, hard) 
" /> */}

  <label for="level">Assignment difficulty level(easy, medium, hard):</label>
  <select id="level" name="level">
    <option value="easy">easy</option>
    <option value="medium">medium</option>
    <option value="hard">hard</option>
   
  </select>
  {/* <input type="submit"></input> */}

</fieldset>





<fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
 

<Example></Example>
 
</fieldset>



<fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">


  <label className="label">Description</label>
  <input type="text" name='description' className="input w-full" placeholder="Description" />

 
</fieldset>

<fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">


  <label className="label">Mark</label>
  <input type="number" name='mark' className="input w-full" placeholder="Mark" />

 
</fieldset>


<fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">


  <label className="label"> Email </label>
  <input type="text" defaultValue={user?.email}  name='email ' className="input w-full" placeholder="Email " />
  {/* <input type="text" defaultValue={user.email} name='email ' className="input w-full" placeholder="Email " /> */}

 
</fieldset>


<fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
 

  <label className="label">Name</label>
  <input type="text"  name='name'defaultValue={user?.displayName}  className="input w-full" placeholder=" Name" />
  {/* <input type="text" defaultValue={user.displayName} name='name' className="input w-full" placeholder=" Name" /> */}

 
</fieldset>

<fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
 

  <label className="label">Photo</label>
  <input type="text" name='photo' className="input w-full" placeholder=" Photo URL" />

 
</fieldset>


</div>

<br/>
{/* <Link to='/asignmentpage'>  <input type="submit" className='btn w-full' value="Add Assignment" />  </Link> */}
<input type="submit" className='btn w-full' value="Add Assignment" />
</form>

        </div>

           </div>

        </div>
    );
};

export default AddAsignment;

// find({status:"pending"})