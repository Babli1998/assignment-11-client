


//chat thik

import React, { useEffect, useState } from 'react';
import PendingCard from './PendingCard';

const PendingDetails = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch('https://studyserver-phi.vercel.app/studys')
      .then(res => res.json())
      .then(data => {
        const pendingOnly = data.filter(item => item.status !== 'completed');
        setData(pendingOnly);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="bg-[#edf2ed] py-20">
      <div className="w-11/12 mx-auto">
        <div className="container p-2 mx-auto sm:p-4 dark:text-gray-800">
          <h2 className="text-3xl font-bold mb-6 text-center">🕒 Pending Assignments</h2>

          <div className="overflow-x-auto">
            <table className="min-w-full text-sm bg-white rounded shadow">
              <thead className="bg-gray-100 text-gray-800 text-left text-base">
                <tr>
                  <th className="p-3">Photo</th>
                  <th className="p-3">Title</th>
                  <th className="p-3">Level</th>
                  <th className="p-3">Examinee</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {data.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center p-4 text-gray-500">
                      No pending assignments found.
                    </td>
                  </tr>
                ) : (
                  data.map((list) => (
                    <PendingCard key={list._id} list={list} loggedInUserEmail="youremail@example.com" />
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PendingDetails;



//submit

// import React, { useEffect, useState } from 'react';
// // import { useAuth } from '../hooks/useAuth'; // Adjust if using Firebase or custom auth
// import axios from 'axios';
// import useAuth from '../../hooks/useAuth';

// const MyAssignmentsPage = () => {
//   const { user } = useAuth(); // Assumes it gives you user.email
//   const [assignments, setAssignments] = useState([]);

//   useEffect(() => {
//     if (user?.email) {
//       axios.get('https://studyserver-phi.vercel.app/studys')
//         .then(res => {
//           const mySubmissions = res.data.filter(
//             item => item.submittedBy === user.email
//           );
//           setAssignments(mySubmissions);
//         })
//         .catch(err => console.error(err));
//     }
//   }, [user?.email]);

//   return (
//     <div className="p-6 max-w-6xl mx-auto">
//       <h2 className="text-3xl font-bold mb-6 text-center">📁 My Submitted Assignments</h2>

//       {assignments.length === 0 ? (
//         <p className="text-center text-gray-500">You haven't submitted any assignments yet.</p>
//       ) : (
//         <div className="overflow-x-auto">
//           <table className="min-w-full bg-white shadow rounded">
//             <thead className="bg-gray-100 text-gray-800 text-sm">
//               <tr>
//                 <th className="p-3 text-left">Title</th>
//                 <th className="p-3 text-left">Status</th>
//                 <th className="p-3 text-left">Total Marks</th>
//                 <th className="p-3 text-left">Your Mark</th>
//                 <th className="p-3 text-left">Feedback</th>
//               </tr>
//             </thead>
//             <tbody>
//               {assignments.map((assignment) => (
//                 <tr key={assignment._id} className="border-t text-sm">
//                   <td className="p-3">{assignment.title}</td>
//                   <td className="p-3 capitalize">
//                     {assignment.status === 'completed' ? (
//                       <span className="text-green-600 font-medium">Completed</span>
//                     ) : (
//                       <span className="text-yellow-500 font-medium">Pending</span>
//                     )}
//                   </td>
//                   <td className="p-3">{assignment.mark}</td>
//                   <td className="p-3">
//                     {assignment.givenMark !== undefined
//                       ? assignment.givenMark
//                       : <span className="text-gray-400 italic">Not marked yet</span>}
//                   </td>
//                   <td className="p-3">
//                     {assignment.feedback
//                       ? assignment.feedback
//                       : <span className="text-gray-400 italic">No feedback</span>}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default MyAssignmentsPage;



// import React, { useEffect, useState } from 'react';
// import useAuth from '../../hooks/useAuth';
// // import { useAuth } from '../hooks/useAuth'; // তোমার authentication hook

// const MySubmit = () => {
//   const { user } = useAuth(); // ধরে নিচ্ছি এখানে user.email পাওয়া যাবে
//   const [submitted, setSubmitted] = useState([]);

//   useEffect(() => {
//     if (user?.email) {
//       fetch('https://studyserver-phi.vercel.app/studys')
//         .then(res => res.json())
//         .then(data => {
//           const mySubmissions = data.filter(item => item.submittedBy === user.email);
//           setSubmitted(mySubmissions);
//         })
//         .catch(error => console.error('Error fetching submitted assignments:', error));
//     }
//   }, [user?.email]);

//   return (
//     <div className="p-6 max-w-6xl mx-auto">
//       <h2 className="text-3xl font-bold mb-6 text-center">📥 My Submitted Assignments</h2>

//       {submitted.length === 0 ? (
//         <p className="text-center text-gray-500">You haven't submitted any assignments yet.</p>
//       ) : (
//         <div className="overflow-x-auto">
//           <table className="min-w-full bg-white shadow rounded">
//             <thead className="bg-gray-100 text-gray-800 text-sm">
//               <tr>
//                 <th className="p-3 text-left">Title</th>
//                 <th className="p-3 text-left">Status</th>
//                 <th className="p-3 text-left">Total Marks</th>
//                 <th className="p-3 text-left">Your Mark</th>
//                 <th className="p-3 text-left">Feedback</th>
//               </tr>
//             </thead>
//             <tbody>
//               {submitted.map((assignment) => (
//                 <tr key={assignment._id} className="border-t text-sm">
//                   <td className="p-3">{assignment.title}</td>
//                   <td className="p-3 capitalize">
//                     {assignment.status === 'completed' ? (
//                       <span className="text-green-600 font-medium">Completed</span>
//                     ) : (
//                       <span className="text-yellow-500 font-medium">Pending</span>
//                     )}
//                   </td>
//                   <td className="p-3">{assignment.mark}</td>
//                   <td className="p-3">
//                     {assignment.givenMark !== undefined
//                       ? assignment.givenMark
//                       : <span className="text-gray-400 italic">Not marked yet</span>}
//                   </td>
//                   <td className="p-3">
//                     {assignment.feedback
//                       ? assignment.feedback
//                       : <span className="text-gray-400 italic">No feedback</span>}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default MySubmit;




//thik pending

// import React from 'react';
// import { use } from 'react';
// import PendingCard from './PendingCard';


// const fetchData = fetch('https://studyserver-phi.vercel.app/studys')
// .then(res => res.json())

// const PendingDetails = () => {

//      const data = use(fetchData)
    

//     return (
//         <div>
            
//      <div className="bg-[#edf2ed] py-20">
// 	 <div className="w-11/12 mx-auto">



//         <div className="container p-2 mx-auto sm:p-4 dark:text-gray-800">
	
// 	<div className="overflow-x-auto">
// 		<table className="min-w-full text-xs">
// 			<colgroup>
// 				<col />
// 				<col />
// 				<col />
// 				<col />
// 				<col />
// 				<col className="w-24" />
// 			</colgroup>
// 			<thead className="dark:bg-gray-300">
// 				<tr className="text-left text-xl">
// 					{/* <th className="p-3">Photo</th> */}
// 					{/* <th className="p-3">Title</th>
					
// 					<th className="p-3">Location</th>
// 					<th className="p-3">LifeStyle</th>
// 					<th className="p-3"></th>
// 					<th className="p-3"></th> */}
					
// 				</tr>
// 			</thead>
// 			<tbody>
// 				{
//                   data.map(list=> <PendingCard key={list._id} list={list}></PendingCard>  )
//                 }
			
// 			</tbody>
// 		</table>
// 	</div>
// </div>


//     </div>
//    </div>



//         </div>
//     );
// };

// export default PendingDetails;

