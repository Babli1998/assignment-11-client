
//pending sob thik //double

// import React from 'react';
// import { Link } from 'react-router';
// import Swal from 'sweetalert2';

// const PendingCard = ({list}) => {


//       // const { _id, title, level, photo } = list;
//       const { _id, title, level, photo ,mark} = list;

//     const handleDelete = (_id) => {
//         console.log(_id);
    
//         Swal.fire({
//           title: "Are you sure?",
//           text: "You won't be able to revert this!",
//           icon: "warning",
//           showCancelButton: true,
//           confirmButtonColor: "#3085d6",
//           cancelButtonColor: "#d33",
//           confirmButtonText: "Yes, delete it!",
//         }).then((result) => {
//           if (result.isConfirmed) {
//             fetch(`https://studyserver-phi.vercel.app/studys/${_id}`, {
//               method: "DELETE",
//             })
//               .then((res) => res.json())
//               .then((data) => {
//                 if (data.deletedCount) {
//                   Swal.fire({
//                     title: "Deleted!",
//                     text: "Your card has been deleted.",
//                     icon: "success",
//                   });
//                 }
//               });
//           }
//         });
//       };

//     //   cut
//     // const { id} = id;
//     //   const handleSubmit (id) => {

//     //   }

//     return (


//         <div>
            
//      <tr className="border-b  border-opacity-20 dark:border-gray-300 dark:bg-gray-50">
//         <td className="p-3">
//           <img className="w-10" src={photo} alt="" />
//         </td>
//         <td className="p-3">
//           <p className="text-xl">{title}</p>
//         </td>
//         <td className="p-3">
//           <p className="font-bold text-xl">{level}</p>
//         </td>

//         <td className="p-3">{/* <p className="text-xl">{lifestyle}</p> */}</td>

//         <td className="p-3">
//           <Link to={`/updateAs/${_id}`}>
//             <button className="btn join-item btn-primary">Update</button>
//           </Link>
//         </td>

//         {/* // m next delete */}

//         <td className="p-3">
//           <button className="btn btn-error " onClick={() => handleDelete(_id)}>
//             Delete
//           </button>
//         </td>


// {/* cut */}
//  <div className='flex gap-6'>

//   <div>
//    {/* <button  className='btn ' onClick={() => handleSubmit(id)}>Give Mark  */}
//    {/* <button  className='btn '>Give Mark 
        
//      </button>
//      <Link to='/modal'></Link> */}

//            <div>
            
//             {/* modal */}
// {/* Open the modal using document.getElementById('ID').showModal() method */}
// <button className="btn" onClick={()=>document.getElementById('my_modal_1').showModal()}>Give Mark {mark} </button>
// <dialog id="my_modal_1" className="modal">
//   <div className="modal-box">
//     <h3 className="font-bold text-lg">Hello!</h3>
//     <p className="py-4">Press ESC key or click the button below to close</p>

//       <button className='btn btn-circle'>Docs</button>
//     <div className="modal-action">
//       <form method="dialog">
//         {/* if there is a button in form, it will close the modal */}
//         <button className="btn">Close</button>
//       </form>
//     </div>
//   </div>
// </dialog>
//         </div>

//   </div>

//     <br/>
//     {/* <button className='btn btn-circle'>Docs</button> */}
//      <br/>
//     <button className='btn btn-active'>Completed</button>

//    </div> 
//         {/* // m next delete end */}

//       </tr>

//         </div>
//     );
// };

// export default PendingCard;



//chat

// import React, { useState } from 'react';
// import Swal from 'sweetalert2';

// const PendingCard = ({ list, loggedInUserEmail }) => {
//   // const { _id, title, level, photo, mark, submittedBy,name, submittedByName, googleDocLink, notes } = list;

//   const { _id, title, level, photo, mark, submittedBy,name,  } = list;

//   const [inputMark, setInputMark] = useState('');
//   const [feedback, setFeedback] = useState('');

//   // Prevent self-marking
//   const isOwnAssignment = submittedBy === loggedInUserEmail;

//   const handleSubmitMark = () => {
//     if (!inputMark || !feedback) {
//       Swal.fire('Error', 'Please fill in both mark and feedback!', 'error');
//       return;
//     }

//     // fetch(`https://studyserver-phi.vercel.app/assignments/${_id}/mark`, {


//     fetch(`https://studyserver-phi.vercel.app/studys/${_id}/mark`, {

//       method: 'PATCH',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({
//         givenMark: inputMark,
//         feedback: feedback,
//         status: 'completed',
//       }),
//     })
//       .then(res => res.json())
//       .then(data => {
//         if (data.modifiedCount) {
//           Swal.fire('Success!', 'Assignment marked successfully.', 'success');
//           document.getElementById(`modal_${_id}`).close();
//         }
//       });
//   };

//   return (
//     <tr className="border-b border-opacity-20 dark:border-gray-300 dark:bg-gray-50">
//       <td className="p-3">
//         <img className="w-10" src={photo} alt="Assignment" />
//       </td>
//       <td className="p-3 text-xl">{title}</td>
//       <td className="p-3 font-bold text-xl">{level}</td>
//       {/* <td className="p-3">{submittedByName}</td> */}
//       <td className="p-3">{name}</td>
//       <td className="p-3">
//         {!isOwnAssignment ? (
//           <button
//             className="btn btn-primary"
//             onClick={() => document.getElementById(`modal_${_id}`).showModal()}
//           >
//             Give Mark
//           </button>
//         ) : (
//           <span className="text-gray-500 italic">Own Submission</span>
//         )}
//       </td>

//       {/* Modal */}
//       <dialog id={`modal_${_id}`} className="modal">
//         <div className="modal-box">
//           <h3 className="font-bold text-xl mb-2">{title}</h3>
//           {/* <p><strong>Submitted by:</strong> {submittedByName}</p> */}

//           <p><strong>Submitted by:</strong> {name}</p>
//           <p className="py-2"><strong>Notes:</strong> {notes}</p>
//           <a href={googleDocLink} target="_blank" rel="noopener noreferrer">
//             <button className="btn btn-circle btn-info mb-3">Docs</button>
//           </a>

//           <div className="space-y-2">
//             <input
//               type="number"
//               placeholder="Enter Mark"
//               className="input input-bordered w-full"
//               value={inputMark}
//               onChange={(e) => setInputMark(e.target.value)}
//               max={mark}
//             />
//             <textarea
//               className="textarea textarea-bordered w-full"
//               placeholder="Enter Feedback"
//               value={feedback}
//               onChange={(e) => setFeedback(e.target.value)}
//             ></textarea>
//           </div>

//           <div className="modal-action">
//             <form method="dialog" className="flex gap-3">
//               <button className="btn" type="submit">Close</button>
//               <button
//                 type="button"
//                 className="btn btn-success"
//                 onClick={handleSubmitMark}
//               >
//                 Submit Mark
//               </button>
//             </form>
//           </div>
//         </div>
//       </dialog>
//     </tr>
//   );
// };

// export default PendingCard;




//2bd chat

import React, { useState } from 'react';
import Swal from 'sweetalert2';

const PendingCard = ({ list, loggedInUserEmail }) => {
  const {
    _id,
    title,
    level,
    photo,
    mark,
    submittedBy,
    name,
    notes,
    googleDocLink,
  } = list;

  const safeId = _id || Math.random().toString(36).slice(2, 9);

  const [inputMark, setInputMark] = useState('');
  const [feedback, setFeedback] = useState('');

  const isOwnAssignment = submittedBy === loggedInUserEmail;

  const handleSubmitMark = () => {
    if (inputMark.trim() === '' || feedback.trim() === '') {
      Swal.fire('Error', 'Please fill in both mark and feedback!', 'error');
      return;
    }

    // fetch(`https://studyserver-phi.vercel.app/studys/${_id}/mark`, {

    fetch(`https://studyserver-phi.vercel.app/studys/${_id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        givenMark: Number(inputMark),
        feedback: feedback,
        status: 'completed',
      }),
    })
      .then(res => res.json())
      .then(data => {
        if (data.modifiedCount) {
          Swal.fire('Success!', 'Assignment marked successfully.', 'success');
          document.getElementById(`modal_${safeId}`).close();
          setInputMark('');
          setFeedback('');
        }
      });
  };

  return (
    <tr className="border-b border-opacity-20 dark:border-gray-300 dark:bg-gray-50">
      <td className="p-3">
        <img className="w-10" src={photo} alt="Assignment" />
      </td>
      <td className="p-3 text-xl">{title}</td>
      <td className="p-3 font-bold text-xl">{level}</td>
      <td className="p-3">{name}</td>
      <td className="p-3">
        {!isOwnAssignment ? (
          <button
            className="btn btn-primary"
            onClick={() =>
              document.getElementById(`modal_${safeId}`).showModal()
            }
          >
            Give Mark
          </button>
        ) : (
          <span className="text-gray-500 italic">Own Submission</span>
        )}
      </td>

      {/* Modal */}
      <dialog id={`modal_${safeId}`} className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-xl mb-2">{title}</h3>
          <p><strong>Submitted by:</strong> {name}</p>
          <p className="py-2"><strong>Notes:</strong> {notes || 'No notes provided.'}</p>
          {googleDocLink && (
            <a
              href={googleDocLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="btn btn-circle btn-info mb-3">Docs</button>
            </a>
          )}

          <div className="space-y-2">
            <input
              type="number"
              placeholder="Enter Mark"
              className="input input-bordered w-full"
              value={inputMark}
              onChange={(e) => setInputMark(e.target.value)}
              max={Number(mark) || 100}
            />
            <textarea
              className="textarea textarea-bordered w-full"
              placeholder="Enter Feedback"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
            ></textarea>
          </div>

          <div className="modal-action">
            <form method="dialog" className="flex gap-3">
              <button className="btn" type="submit">Close</button>
              <button
                type="button"
                className="btn btn-success"
                onClick={handleSubmitMark}
              >
                Submit Mark
              </button>
            </form>
          </div>
        </div>
      </dialog>
    </tr>
  );
};

export default PendingCard;
