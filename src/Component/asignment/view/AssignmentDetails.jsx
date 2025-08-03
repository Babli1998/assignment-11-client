

import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import Swal from "sweetalert2";
// import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../../../../firebase.init";


// const ViewCard = ({ list }) => {
//   const { _id, title, level, photo, creatorEmail } = list;
//   const navigate = useNavigate();
//   const [user] = useState(auth);

//   const handleDelete = (_id) => {
//     if (user?.email !== creatorEmail) {
//       return Swal.fire({
//         icon: "error",
//         title: "Unauthorized",
//         text: "You can only delete assignments you created."
//       });
//     }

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
//                 text: "Your assignment has been deleted.",
//                 icon: "success",
//               });
//             }
//           });
//       }
//     });
//   };

//   const handleView = () => {
//     navigate(`/assignment/${_id}`);
//   };

//   return (
//     <tr className="border-b border-opacity-20 dark:border-gray-300 dark:bg-gray-50">
//       <td className="p-3">
//         <img className="w-10" src={photo} alt="" />
//       </td>
//       <td className="p-3">
//         <p className="text-xl">{title}</p>
//       </td>
//       <td className="p-3">
//         <p className="font-bold text-xl">{level}</p>
//       </td>
//       <td className="p-3">
//         <button className="btn btn-info" onClick={handleView}>
//           View Assignment
//         </button>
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

const AssignmentDetails = () => {
  const { id } = useParams();
  const [assignment, setAssignment] = useState({});
  const [showForm, setShowForm] = useState(false);
  const [user] = useState(auth);

  useEffect(() => {
    fetch(`https://studyserver-phi.vercel.app/studys/${id}`)
      .then((res) => res.json())
      .then((data) => setAssignment(data));
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const gLink = form.gLink.value;
    const quickNote = form.quickNote.value;

    const submission = {
      assignmentId: id,
      userEmail: user.email,
      googleDoc: gLink,
      quickNote,
      status: "pending",
    };

    fetch("https://studyserver-phi.vercel.app/studys", {        //submission
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(submission),
    })
      .then((res) => res.json())
      .then(() => {
        Swal.fire("Submitted!", "Assignment submitted successfully.", "success");
        form.reset();
        setShowForm(false);
      });
  };

  return (
    <div className="p-10 bg-gray-100 min-h-screen">
      <div className="bg-white p-5 rounded shadow-lg">
        
        <img className="w-32" src={assignment.photo} alt="" />
        <h2 className="text-2xl font-bold">{assignment.title}</h2>
        <p className="text-lg">Level: {assignment.level}</p>
        <button className="btn btn-primary mt-4" onClick={() => setShowForm(true)}>
          Take Assignment
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mt-6 bg-white p-6 rounded shadow">
          <label className="block mb-2">Google Docs Link:</label>
          <input
            type="url"
            name="gLink"
            required
            className="input input-bordered w-full mb-4"
          />
          <label className="block mb-2">Quick Note:</label>
          <textarea
            name="quickNote"
            className="textarea textarea-bordered w-full"
          ></textarea>

          {/* <button type="submit" className="btn btn-success mt-4">
            Submit Assignment         
            </button> */}


{/* add */}
  

          <button type="submit" className="btn btn-success mt-4">
            Submit Assignment
           
<Link to='/MySubmit'> </Link>
          </button>
        </form>
      )}


    </div>
  );
};

export default AssignmentDetails;



// nai
// // chat extra final por/viewcard/viewdetails


// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router";
// // import { useParams } from "react-router-dom";
// import Swal from "sweetalert2";

// const AssignmentDetails = () => {
//   const { id } = useParams();
//   const [assignment, setAssignment] = useState({});
//   const [showForm, setShowForm] = useState(false);

//   useEffect(() => {
//     fetch(`https://studyserver-phi.vercel.app/studys/${id}`)
//       .then((res) => res.json())
//       .then((data) => setAssignment(data));
//   }, [id]);

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const form = e.target;
//     const googleLink = form.googleLink.value;
//     const quickNote = form.quickNote.value;

//     const submissionData = {
//       assignmentId: id,
//       googleLink,
//       quickNote,
//       status: "pending",
//       email: "user@example.com", // ⛳ এখানে ইউজারের ইমেইল বসাবে (auth system থেকে)
//     };

//     fetch("https://studyserver-phi.vercel.app/submissions", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(submissionData),
//     })
//       .then((res) => res.json())
//       .then((data) => {
//         Swal.fire("Submitted!", "Your assignment is submitted.", "success");
//         form.reset();
//         setShowForm(false);
//       });
//   };

//   return (
//     <div className="p-10 bg-[#f7fafc] min-h-screen">
//       <div className="max-w-3xl mx-auto bg-white shadow-md p-6 rounded">
//         <img src={assignment.photo} className="w-full rounded mb-4" alt="" />
//         <h2 className="text-3xl font-bold mb-2">{assignment.title}</h2>
//         <p className="text-xl font-semibold mb-1">Level: {assignment.level}</p>

//         <button
//           onClick={() => setShowForm(true)}
//           className="mt-4 btn btn-primary"
//         >
//           Take Assignment
//         </button>

//         {showForm && (
//           <form onSubmit={handleSubmit} className="mt-6 space-y-4">
//             <input
//               type="url"
//               name="googleLink"
//               placeholder="Google Docs Link"
//               className="input input-bordered w-full"
//               required
//             />
//             <textarea
//               name="quickNote"
//               placeholder="Quick Note"
//               className="textarea textarea-bordered w-full"
//             ></textarea>
//             <button type="submit" className="btn btn-success">
//               Submit Assignment
//             </button>
//           </form>
//         )}
//       </div>
//     </div>
//   );
// };

// export default AssignmentDetails;



// other chat

// import React, { useEffect, useState } from "react";
// // import { Link, useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";
// // import { useAuthState } from "react-firebase-hooks/auth";
// // import auth from "../firebase.config";
// // import { auth } from '../../firebase.init';
// import { auth } from "../../../../firebase.init";
// import { Link, useNavigate, useParams } from "react-router";

// const ViewCard = ({ list }) => {
//   const { _id, title, level, photo } = list;
//   const navigate = useNavigate();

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

//   const handleView = () => {
//     navigate(`/assignment/${_id}`);
//   };

//   return (
//     <tr className="border-b border-opacity-20 dark:border-gray-300 dark:bg-gray-50">
//       <td className="p-3">
//         <img className="w-10" src={photo} alt="" />
//       </td>
//       <td className="p-3">
//         <p className="text-xl">{title}</p>
//       </td>
//       <td className="p-3">
//         <p className="font-bold text-xl">{level}</p>
//       </td>
//       <td className="p-3">
//         <button className="btn btn-info" onClick={handleView}>
//           View Assignment
//         </button>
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

// export const AssignmentDetails = () => {
//   const { id } = useParams();
//   const [assignment, setAssignment] = useState({});
//   const [showForm, setShowForm] = useState(false);
// //   const [user] = useAuthState(auth);
//   const [user] = useState(auth);

//   useEffect(() => {
//     fetch(`https://studyserver-phi.vercel.app/studys/${id}`)
//       .then((res) => res.json())
//       .then((data) => setAssignment(data));
//   }, [id]);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const form = e.target;
//     const gLink = form.gLink.value;
//     const quickNote = form.quickNote.value;

//     const submission = {
//       assignmentId: id,
//       userEmail: user.email,
//       googleDoc: gLink,
//       quickNote,
//       status: "pending",
//     };

//     fetch("https://studyserver-phi.vercel.app/submissions", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(submission),
//     })
//       .then((res) => res.json())
//       .then(() => {
//         Swal.fire("Submitted!", "Assignment submitted successfully.", "success");
//         form.reset();
//         setShowForm(false);
//       });
//   };

//   return (
//     <div className="p-10 bg-gray-100 min-h-screen">
//       <div className="bg-white p-5 rounded shadow-lg">
//         <img className="w-32" src={assignment.photo} alt="" />
//         <h2 className="text-2xl font-bold">{assignment.title}</h2>
//         <p className="text-lg">Level: {assignment.level}</p>
//         <button className="btn btn-primary mt-4" onClick={() => setShowForm(true)}>
//           Take Assignment
//         </button>
//       </div>

//       {showForm && (
//         <form onSubmit={handleSubmit} className="mt-6 bg-white p-6 rounded shadow">
//           <label className="block mb-2">Google Docs Link:</label>
//           <input
//             type="url"
//             name="gLink"
//             required
//             className="input input-bordered w-full mb-4"
//           />
//           <label className="block mb-2">Quick Note:</label>
//           <textarea
//             name="quickNote"
//             className="textarea textarea-bordered w-full"
//           ></textarea>
//           <button type="submit" className="btn btn-success mt-4">
//             Submit Assignment
//           </button>
//         </form>
//       )}
//     </div>
//   );
// };

// export default ViewCard;



// 4

// import React, { useEffect, useState } from "react";
// // import { Link, useNavigate, useParams } from "react-router-dom";
// import Swal from "sweetalert2";
// // import { useAuthState } from "react-firebase-hooks/auth";
// import { auth } from "../../../../firebase.init";
// import { Link, useNavigate, useParams } from "react-router";
// // import auth from "../firebase.config";

// const ViewC = ({ list }) => {
//   const { _id, title, level, photo, email } = list;
// //   const { _id, title, level, photo, creatorEmail } = list;
//   const navigate = useNavigate();
//   const [user] = useState(auth);

//   const handleDelete = (_id) => {
//     // if (user?.email !== creatorEmail) {
//     if (user?.email !== email) {
//       return Swal.fire({
//         icon: "error",
//         title: "Unauthorized",
//         text: "You can only delete assignments you created."
//       });
//     }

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
//                 text: "Your assignment has been deleted.",
//                 icon: "success",
//               });
//             }
//           });
//       }
//     });
//   };

//   const handleView = () => {
//     navigate(`/assignment/${_id}`);
//   };

//   return (
//     <tr className="border-b border-opacity-20 dark:border-gray-300 dark:bg-gray-50">
//       <td className="p-3">
//         <img className="w-10" src={photo} alt="" />
//       </td>
//       <td className="p-3">
//         <p className="text-xl">{title}</p>
//       </td>
//       <td className="p-3">
//         <p className="font-bold text-xl">{level}</p>
//       </td>
//       <td className="p-3">
//         <button className="btn btn-info" onClick={handleView}>
//           View Assignment
//         </button>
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

// export const AssignmentDetails = () => {
//   const { id } = useParams();
//   const [assignment, setAssignment] = useState({});
//   const [showForm, setShowForm] = useState(false);
// //   const [user] = useAuthState(auth);
//   const [user] = useState(auth);

//   useEffect(() => {
//     fetch(`https://studyserver-phi.vercel.app/studys/${id}`)
//       .then((res) => res.json())
//       .then((data) => setAssignment(data));
//   }, [id]);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const form = e.target;
//     const gLink = form.gLink.value;
//     const quickNote = form.quickNote.value;

//     const submission = {
//       assignmentId: id,
//       userEmail: user.email,
//       googleDoc: gLink,
//       quickNote,
//       status: "pending",
//     };

//     // fetch("https://studyserver-phi.vercel.app/submissions", {
//     fetch("https://studyserver-phi.vercel.app/studys", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(submission),
//     })
//       .then((res) => res.json())
//       .then(() => {
//         Swal.fire("Submitted!", "Assignment submitted successfully.", "success");
//         form.reset();
//         setShowForm(false);
//       });
//   };

//   return (
//     <div className="p-10 bg-gray-100 min-h-screen">
//       <div className="bg-white p-5 rounded shadow-lg">
//         <img className="w-32" src={assignment.photo} alt="" />
//         <h2 className="text-2xl font-bold">{assignment.title}</h2>
//         <p className="text-lg">Level: {assignment.level}</p>
//         <button className="btn btn-primary mt-4" onClick={() => setShowForm(true)}>
//           Take Assignment
//         </button>
//       </div>

//       {showForm && (
//         <form onSubmit={handleSubmit} className="mt-6 bg-white p-6 rounded shadow">
//           <label className="block mb-2">Google Docs Link:</label>
//           <input
//             type="url"
//             name="gLink"
//             required
//             className="input input-bordered w-full mb-4"
//           />
//           <label className="block mb-2">Quick Note:</label>
//           <textarea
//             name="quickNote"
//             className="textarea textarea-bordered w-full"
//           ></textarea>
//           <button type="submit" className="btn btn-success mt-4">
//             Submit Assignment
//           </button>
//         </form>
//       )}
//     </div>
//   );
// };

// export default ViewC;


// 555

// import React, { useEffect, useState } from "react";
// // import { Link, useNavigate, useParams } from "react-router-dom";
// import Swal from "sweetalert2";
// // import { useAuthState } from "react-firebase-hooks/auth";
// // import auth from "../firebase.config";
// import { Link, useNavigate, useParams } from "react-router";
// import { auth } from "../../../../firebase.init";

// const AssignmentDetails = ({ list }) => {
//   const { _id, title, level, photo, creatorEmail } = list;
//   const navigate = useNavigate();
//   const [user] = useState(auth);

//   const handleDelete = (_id) => {
//     if (user?.email !== creatorEmail) {
//       return Swal.fire({
//         icon: "error",
//         title: "Unauthorized",
//         text: "You can only delete assignments you created."
//       });
//     }

//     Swal.fire({
//       title: "Are you sure?",
//       text: "You won't be able to revert this!",
//       icon: "warning",
//       showCancelButton: true,
//     //   confirmButtonColor: "#3085d6",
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
//                 text: "Your assignment has been deleted.",
//                 icon: "success",
//               });
//             }
//           });
//       }
//     });
//   };

//   const handleView = () => {
//     navigate(`/assignment/${_id}`);
//   };

//   return (
//     <tr className="border-b border-opacity-20 dark:border-gray-300 dark:bg-gray-50">
//       <td className="p-3">
//         <img className="w-10" src={photo} alt="" />
//       </td>
//       <td className="p-3">
//         <p className="text-xl">{title}</p>
//       </td>
//       <td className="p-3">
//         <p className="font-bold text-xl">{level}</p>
//       </td>
//       <td className="p-3">
//         <button className="btn btn-info" onClick={handleView}>
//           View Assignment
//         </button>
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

// export const AssignmentDetaill = () => {
//   const { id } = useParams();
//   const [assignment, setAssignment] = useState({});
//   const [showForm, setShowForm] = useState(false);
//   const [user] = useState(auth);

//   useEffect(() => {
//     fetch(`https://studyserver-phi.vercel.app/studys/${id}`)
//       .then((res) => res.json())
//       .then((data) => setAssignment(data));
//   }, [id]);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const form = e.target;
//     const gLink = form.gLink.value;
//     const quickNote = form.quickNote.value;

//     const submission = {
//       assignmentId: id,
//       userEmail: user.email,
//       googleDoc: gLink,
//       quickNote,
//       status: "pending",
//     };

//     fetch("https://studyserver-phi.vercel.app/studys", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(submission),
//     })
//       .then((res) => res.json())
//       .then(() => {
//         Swal.fire("Submitted!", "Assignment submitted successfully.", "success");
//         form.reset();
//         setShowForm(false);
//       });
//   };

//   return (
//     <div className="p-10 bg-gray-100 min-h-screen">
//       <div className="bg-white p-5 rounded shadow-lg">
//         <img className="w-32" src={assignment.photo} alt="" />
//         <h2 className="text-2xl font-bold">{assignment.title}</h2>
//         <p className="text-lg">Level: {assignment.level}</p>
//         <button className="btn btn-primary mt-4" onClick={() => setShowForm(true)}>
//           Take Assignment
//         </button>
//       </div>

//       {showForm && (
//         <form onSubmit={handleSubmit} className="mt-6 bg-white p-6 rounded shadow">
//           <label className="block mb-2">Google Docs Link:</label>
//           <input
//             type="url"
//             name="gLink"
//             required
//             className="input input-bordered w-full mb-4"
//           />
//           <label className="block mb-2">Quick Note:</label>
//           <textarea
//             name="quickNote"
//             className="textarea textarea-bordered w-full"
//           ></textarea>
//           <button type="submit" className="btn btn-success mt-4">
//             Submit Assignment
//           </button>
//         </form>
//       )}
//     </div>
//   );
// };

// export default AssignmentDetails;


// /// 666



// 



   
{/* 
      import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { useAuthState } from "react-firebase-hooks/auth";
import auth from "../firebase.config";

const PendingAssignments = () => {
  const [user] = useAuthState(auth);
  const [pendingAssignments, setPendingAssignments] = useState([]);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [mark, setMark] = useState("");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    fetch("https://studyserver-phi.vercel.app/submissions")
      .then((res) => res.json())
      .then((data) => {
        const pending = data.filter(
          (item) => item.status === "pending" && item.userEmail !== user.email
        );
        setPendingAssignments(pending);
      });
  }, [user.email]);

  const handleGiveMark = (assignment) => {
    setSelectedAssignment(assignment);
  };

  const handleMarkSubmit = () => {
    const updated = {
      mark,
      feedback,
      status: "completed",
    };

    fetch(`https://studyserver-phi.vercel.app/submissions/${selectedAssignment._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated),
    })
      .then((res) => res.json())
      .then(() => {
        Swal.fire("Marked!", "Assignment has been marked.", "success");
        setSelectedAssignment(null);
        setMark("");
        setFeedback("");
        setPendingAssignments((prev) =>
          prev.filter((item) => item._id !== selectedAssignment._id)
        );
      });
  };

  return (
    <div className="p-10 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold mb-6">Pending Assignments</h2>
      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead>
            <tr>
              <th>Title</th>
              <th>Marks</th>
              <th>Examinee</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {pendingAssignments.map((assignment) => (
              <tr key={assignment._id}>
                <td>{assignment.assignmentTitle}</td>
                <td>{assignment.assignmentMarks}</td>
                <td>{assignment.userEmail}</td>
                <td>
                  <button
                    className="btn btn-primary"
                    onClick={() => handleGiveMark(assignment)}
                  >
                    Give Mark
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedAssignment && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Evaluate Assignment</h3>
            <p className="mt-2">
              <a
                href={selectedAssignment.googleDoc}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline"
              >
                View Google Doc
              </a>
            </p>
            <p className="mt-2">Note: {selectedAssignment.quickNote}</p>
            <input
              type="number"
              placeholder="Give Mark"
              value={mark}
              onChange={(e) => setMark(e.target.value)}
              className="input input-bordered w-full mt-4"
            />
            <textarea
              placeholder="Feedback"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              className="textarea textarea-bordered w-full mt-2"
            ></textarea>
            <div className="modal-action">
              <button onClick={handleMarkSubmit} className="btn btn-success">
                Submit
              </button>
              <button
                onClick={() => setSelectedAssignment(null)}
                className="btn"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PendingAssignments; */}
   