


// 
// add

import React from 'react';
import { use } from 'react';
import { AuthContext } from '../../context/AuthContext';
import axios from 'axios';
import { useNavigate } from 'react-router'
   import Swal from 'sweetalert2'


const Create = () => {

  // axoos
const navigate = useNavigate()
  // 
const {user} = use(AuthContext)





const handleCreate = e =>{
e.preventDefault();
const form = e.target;
const formData = new FormData(form);
const newStudy = Object.fromEntries(formData.entries())

// 
newStudy.email = user?.email
newStudy.likedBy = []

// axios/problem
axios.post('https://studyserver-phi.vercel.app/studys',newStudy)
.then(data =>{
console.log(
  data
)

Swal.fire({
  position: "top-end",
  icon: "success",
  title: "Your work has been saved",
  showConfirmButton: false,
  timer: 1500
});
navigate('/')

})



// save study data/post
// fetch('https://studyserver-phi.vercel.app/studys',{
// method: 'POST',
//  headers: {
//     'content-type': 'application/json'
//   },
//   body: JSON.stringify(newStudy),



// })
// .then(res => res.json())
// .then(data => {
//   console.log(data)

//  Swal.fire({
//   position: "top-end",
//   icon: "success",
//   title: "Your work has been saved",
//   showConfirmButton: false,
//   timer: 1500
// });
// // navigate('/')

// })

// console.log(newStudy);

// end/save/post




// // send study data to the server/db// cut hobe
// fetch('https://studyserver-phi.vercel.app/studys',{
//   method: 'POST',
//   headers: {
//     'content-type': 'application/json'
//   },
//   body: JSON.stringify(newStudy)

// })
// .then(res => res.json())
// .then(data =>{
//   console.log(data)
// })

// // end



}

    return (


        <div>
          <div className='text-center text-3xl'>Add Assignment</div>
            
<form onSubmit={handleCreate}>

<div className='grid grid-cols-1 md:grid-cols-2 gap-1'>

<fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
 

  <label className="label">Title</label>
  <input type="text" name='title' className="input w-full" placeholder="Title Name" />

 
</fieldset>

<fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
 

  <label className="label">assignment difficulty level</label>
  <input type="text" name='level' className="input w-full" placeholder="assignment difficulty level(easy, medium, hard)" />

 
</fieldset>

<fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
 

  <label className="label">Date</label>
  <input type="text" name='date' className="input w-full" placeholder="Date" />

 
</fieldset>



<fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">


  <label className="label">Description</label>
  <input type="text" name='description' className="input w-full" placeholder="Description" />

 
</fieldset>




<fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">


  <label className="label"> Email </label>
  <input type="text"  name='email ' className="input w-full" placeholder="Email " />
  {/* <input type="text" defaultValue={user.email} name='email ' className="input w-full" placeholder="Email " /> */}

 
</fieldset>


<fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
 

  <label className="label">Name</label>
  <input type="text"  name='name' className="input w-full" placeholder=" Name" />
  {/* <input type="text" defaultValue={user.displayName} name='name' className="input w-full" placeholder=" Name" /> */}

 
</fieldset>

<fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
 

  <label className="label">Photo</label>
  <input type="text" name='photo' className="input w-full" placeholder=" Photo URL" />

 
</fieldset>
<br/>
<input type="submit" className='btn w-full' value="Add Assignment" />

</div>

</form>

        </div>
    );
};

export default Create;


// 


  // _id:  ObjectId('666be8c72f1f1e1234567890'),
  // title: "English Essay: My Favorite Season",
  // description: "Write a 300-word essay on your favorite season. Use proper grammar and paragraph structure.",
  // marks: 15,
  // thumbnailImageURL: "https://example.com/images/essay-thumbnail.jpg",
  // difficulty: "easy", 
  // dueDate: "2025-06-25T00:00:00.000Z"

// 

// [
//   {
//     "title": "English Essay: My Favorite Season",
//     "description": "Write a 300-word essay on your favorite season. Use proper grammar and paragraph structure.",
//     "marks": 15,
//     "thumbnailImageURL": "https://example.com/images/essay-thumbnail.jpg",
//     "difficulty": "easy",
//     "dueDate": { "$date": "2025-06-25T00:00:00.000Z" }
//   },
//   {
//     "title": "Science Project: Solar System Model",
//     "description": "Create a working model of the solar system showing all 8 planets.",
//     "marks": 20,
//     "thumbnailImageURL": "https://example.com/images/solar-system.jpg",
//     "difficulty": "medium",
//     "dueDate": { "$date": "2025-06-30T00:00:00.000Z" }
//   },
//   {
//     "title": "Math Assignment: Algebra Worksheet",
//     "description": "Solve problems from Chapter 5, Exercise 1 to 5.",
//     "marks": 25,
//     "thumbnailImageURL": "https://example.com/images/algebra.jpg",
//     "difficulty": "hard",
//     "dueDate": { "$date": "2025-07-05T00:00:00.000Z" }
//   }
// ]
                                                                                                                                    