

import React from 'react';
import { FaUsers, FaClipboardList, FaCheckCircle, FaChalkboardTeacher } from 'react-icons/fa';

const features = [
  {
    icon: <FaUsers className="text-4xl text-green-500" />,
    title: 'Collaborative Study Groups',
    description: 'Join your friends, form online study groups, and work on assignments together.',
  },
  {
    icon: <FaClipboardList className="text-4xl text-blue-500" />,
    title: 'Create & Submit Assignments',
    description: 'Easily create assignments and submit them with Google Docs integration.',
  },
  {
    icon: <FaCheckCircle className="text-4xl text-purple-500" />,
    title: 'Evaluate Peers',
    description: 'Grade your friends’ work and give feedback with our friendly marking system.',
  },
  {
    icon: <FaChalkboardTeacher className="text-4xl text-yellow-500" />,
    title: 'Progress Tracking',
    description: 'See all your attempted assignments, their marks, status, and feedback at one place.',
  },
];

const FeatureSection = () => {
  return (
    <section className="bg-white dark:bg-gray-900 py-16 px-6 md:px-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white">
          🔥 Application Features
        </h2>
        <p className="mt-2 text-gray-600 dark:text-gray-300">
          Empowering group study through collaboration, submission, and evaluation
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {features.map((feature, idx) => (
          <div
            key={idx}
            className="bg-gray-100 dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300"
          >
            <div className="mb-4">{feature.icon}</div>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
              {feature.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureSection;








// // import React from 'react';

// // const Feature = () => {
// //     return (
// //         <div>
// //            <div className="bg-gradient-to-b from-white to-green-50 py-16 px-6">
// //   <div className="max-w-6xl mx-auto text-center">
// //     <h2 className="text-4xl font-bold text-green-700 mb-4">🌟 Key Features</h2>
// //     <p className="text-gray-600 mb-12 text-lg">
// //       Discover what makes our Assignment App special and student-friendly.
// //     </p>

// //     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

// //       {/* Feature 1 */}
// //       <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300">
// //         <div className="text-4xl text-green-600 mb-4">📝</div>
// //         <h3 className="text-xl font-semibold text-green-800 mb-2">Easy Assignment Submission</h3>
// //         <p className="text-gray-600">
// //           Quickly upload your PDF or DOCX assignments directly from your dashboard without hassle.
// //         </p>
// //       </div>

// //       {/* Feature 2 */}
// //       <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300">
// //         <div className="text-4xl text-green-600 mb-4">📅</div>
// //         <h3 className="text-xl font-semibold text-green-800 mb-2">Deadline Reminders</h3>
// //         <p className="text-gray-600">
// //           Never miss a deadline with our built-in reminder system and weekly email notifications.
// //         </p>
// //       </div>

// //       {/* Feature 3 */}
// //       <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300">
// //         <div className="text-4xl text-green-600 mb-4">📊</div>
// //         <h3 className="text-xl font-semibold text-green-800 mb-2">Grading Overview</h3>
// //         <p className="text-gray-600">
// //           View your grades, feedback, and submission history all in one place with beautiful charts.
// //         </p>
// //       </div>

// //       {/* Feature 4 */}
// //       <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300">
// //         <div className="text-4xl text-green-600 mb-4">🔒</div>
// //         <h3 className="text-xl font-semibold text-green-800 mb-2">Secure & Private</h3>
// //         <p className="text-gray-600">
// //           Your files and personal information are fully protected with our secure system.
// //         </p>
// //       </div>

// //       {/* Feature 5 */}
// //       <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300">
// //         <div className="text-4xl text-green-600 mb-4">📂</div>
// //         <h3 className="text-xl font-semibold text-green-800 mb-2">Organized Dashboard</h3>
// //         <p className="text-gray-600">
// //           Easily manage all your subjects, assignments, and due dates from one clean dashboard.
// //         </p>
// //       </div>

// //       {/* Feature 6 */}
// //       <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300">
// //         <div className="text-4xl text-green-600 mb-4">🌐</div>
// //         <h3 className="text-xl font-semibold text-green-800 mb-2">Mobile Friendly</h3>
// //         <p className="text-gray-600">
// //           Access everything from your phone or tablet – anywhere, anytime with responsive design.
// //         </p>
// //       </div>

// //     </div>
// //   </div>
// // </div>
 
// //         </div>
// //     );
// // };

// // export default Feature;


// import React from 'react';

// const Feature = () => {
//     return (
//         <div>
//             <div className="min-h-screen bg-gradient-to-b from-green-50 to-white py-12 px-4">
//   <div className="max-w-5xl mx-auto">
//     {/* Header */}
//     <h1 className="text-4xl font-bold text-green-700 text-center mb-6">📚 Assignment Dashboard</h1>
//     <p className="text-center text-gray-600 text-lg mb-10">
//       Submit, track, and manage your assignments with ease.
//     </p>

//     {/* Submit Button */}
//     <div className="flex justify-center mb-12">
//       <button className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition">
//         ➕ Submit New Assignment
//       </button>
//     </div>

//     {/* Assignment Table */}
//     <div className="overflow-x-auto">
//       <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
//         <thead className="bg-green-600 text-white">
//           <tr>
//             <th className="py-3 px-4 text-left">📄 Assignment</th>
//             <th className="py-3 px-4 text-left">📅 Deadline</th>
//             <th className="py-3 px-4 text-left">📥 Status</th>
//             <th className="py-3 px-4 text-left">✅ Action</th>
//           </tr>
//         </thead>
//         <tbody className="text-gray-700">
//           {/* Row 1 */}
//           <tr className="border-b hover:bg-green-50 transition">
//             <td className="py-3 px-4">Math Assignment 1</td>
//             <td className="py-3 px-4">June 30, 2025</td>
//             <td className="py-3 px-4">Not Submitted</td>
//             <td className="py-3 px-4">
//               <button className="bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-2 rounded">Submit</button>
//             </td>
//           </tr>
//           {/* Row 2 */}
//           <tr className="border-b hover:bg-green-50 transition">
//             <td className="py-3 px-4">Science Report</td>
//             <td className="py-3 px-4">June 25, 2025</td>
//             <td className="py-3 px-4">Submitted</td>
//             <td className="py-3 px-4">
//               <button className="bg-gray-400 text-white px-4 py-2 rounded cursor-not-allowed" disabled>
//                 Submitted
//               </button>
//             </td>
//           </tr>
//           {/* Row 3 */}
//           <tr className="hover:bg-green-50 transition">
//             <td className="py-3 px-4">English Essay</td>
//             <td className="py-3 px-4">July 2, 2025</td>
//             <td className="py-3 px-4">Not Submitted</td>
//             <td className="py-3 px-4">
//               <button className="bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-2 rounded">Submit</button>
//             </td>
//           </tr>
//         </tbody>
//       </table>
//     </div>

//     {/* Footer Note */}
//     <p className="text-center text-sm text-gray-500 mt-10">
//       ✨ Tip: You can only submit assignments before the deadline. Once submitted, editing is disabled.
//     </p>
//   </div>
// </div>

//         </div>
//     );
// };

// export default Feature;


