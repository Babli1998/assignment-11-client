


import React from "react";
import { Link } from "react-router";
import Swal from "sweetalert2";

const ViewCard = ({ list }) => {
  // const { _id, title, level, photo ,mark} = list;

  const { _id, title, level, photo ,mark,obtain,feedback} = list;

  const handleDelete = (_id) => {
    console.log(_id);

    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://studyserver-phi.vercel.app/studys/${_id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount) {
              Swal.fire({
                title: "Deleted!",
                text: "Your card has been deleted.",
                icon: "success",
              });
            }
          });
      }
    });
  };

  return (

    
    <div>
     
 


      <th></th>
      <th>Title</th>
      <th>Level</th>
       <th>Mark</th>


      <th>Update</th>
      <th>Delete</th>
{/*      
      <th>obtained marks</th>
       <th>feedback</th>
      <th> status</th> */}

      <tr className="border-b border-opacity-20 dark:border-gray-300 dark:bg-gray-50">
        <td className="p-3">
          <img className="w-10" src={photo} alt="" />
        </td>
        <td className="p-3">
          <p className="text-xl">{title}</p>
        </td>
        <td className="p-3">
          <p className="font-bold text-xl">{level}</p>
        </td>

        <td className="p-3"><p className="text-xl">{mark}</p></td>


        <td className="p-3">
          <Link to={`/updateAs/${_id}`}>
            <button className="btn join-item btn-primary">Update</button>
          </Link>
        </td>

        {/* // m next delete */}

        <td className="p-3">
          <button className="btn btn-error " onClick={() => handleDelete(_id)}>
            Delete
          </button>
        </td>



 <td className="p-3">
          {/* <button className="btn btn-accent " >
          Feedback: {feedback}
          </button> */}

        </td>
        <td className="p-3">
          {/* <button>
           ObtainMark {obtain}
          </button> */}

           </td>

        {/* <td className="p-3">
          <button className="btn btn-accent " >
           
          </button>
        </td>
        <td className="p-3">
          <button className="btn btn-error " onClick={() => handleDelete(_id)}>
            Delete
          </button>

        </td>
        <td className="p-3">
          <button className="btn btn-error " onClick={() => handleDelete(_id)}>
            Delete
          </button>
        </td> */}




        {/* // m next delete end */}
      </tr>
    </div>
  );
};

export default ViewCard;




// chatgp


// import React from "react";
// import { Link } from "react-router";

// import Swal from "sweetalert2";

// const ViewCard = ({ list }) => {
//   const { _id, title, level, photo } = list;

//   const handleDelete = (_id) => {
//     Swal.fire({
//       title: "Are you sure?",
//       text: "You won't be able to revert this!",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#3085d6",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, delete it!",
//     }).then((result) => {
//       if (result.isConfirmed) {
//         fetch(`https://studyserver-phi.vercel.app/studys/${_id}`, {
//           method: "DELETE",
//         })
//           .then((res) => res.json())
//           .then((data) => {
//             if (data.deletedCount) {
//               Swal.fire({
//                 title: "Deleted!",
//                 text: "Your card has been deleted.",
//                 icon: "success",
//               });
//             }
//           });
//       }
//     });
//   };

//   return (
//     <tr className="border-b border-opacity-20 dark:border-gray-300 dark:bg-gray-50">
//       <td className="p-3">
//         <img className="w-10" src={photo} alt="" />
//       </td>
//       <td className="p-3 text-xl">{title}</td>
//       <td className="p-3 font-bold text-xl">{level}</td>

//       <td className="p-3">
//         <Link to={`/assignment/${_id}`}>
//           <button className="btn btn-success">View Assignment</button>
//         </Link>
//       </td>

//       <td className="p-3">
//         <Link to={`/updateAs/${_id}`}>
//           <button className="btn join-item btn-primary">Update</button>
//         </Link>
//       </td>

//       <td className="p-3">
//         <button className="btn btn-error" onClick={() => handleDelete(_id)}>
//           Delete
//         </button>
//       </td>
//     </tr>
//   );
// };

// export default ViewCard;


// chat 2

// ViewCard.jsx
// import React from "react";
// import { Link } from "react-router";

// import Swal from "sweetalert2";

// const ViewCard = ({ list }) => {
//   const { _id, title, level, photo } = list;

//   const handleDelete = (_id) => {
//     Swal.fire({
//       title: "Are you sure?",
//       text: "You won't be able to revert this!",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#3085d6",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, delete it!",
//     }).then((result) => {
//       if (result.isConfirmed) {
//         fetch(`https://studyserver-phi.vercel.app/studys/${_id}`, {
//           method: "DELETE",
//         })
//           .then((res) => res.json())
//           .then((data) => {
//             if (data.deletedCount) {
//               Swal.fire({
//                 title: "Deleted!",
//                 text: "Your card has been deleted.",
//                 icon: "success",
//               });
//             }
//           });
//       }
//     });
//   };

//   return (
//     <tr className="border-b border-opacity-20 dark:border-gray-300 dark:bg-gray-50">
//       <td className="p-3">
//         <img className="w-10" src={photo} alt="" />
//       </td>
//       <td className="p-3 text-xl">{title}</td>
//       <td className="p-3 font-bold text-xl">{level}</td>
//       <td className="p-3">
//         <Link to={`/assignment/${_id}`}>
//           <button className="btn btn-success">View Assignment</button>
//         </Link>
//       </td>
//       <td className="p-3">
//         <Link to={`/updateAs/${_id}`}>
//           <button className="btn join-item btn-primary">Update</button>
//         </Link>
//       </td>
//       <td className="p-3">
//         <button className="btn btn-error" onClick={() => handleDelete(_id)}>
//           Delete
//         </button>
//       </td>
//     </tr>
//   );
// };

// export default ViewCard;