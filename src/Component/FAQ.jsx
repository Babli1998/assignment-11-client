

// import React from 'react';

// const FAQ = () => {


//     return (
//         <div>
            
// <div className="max-w-4xl mx-auto px-4 py-12">
//   <h2 className="text-4xl font-bold text-center text-green-700 mb-12">
//     📚 Assignment Page - Questions & Answers
//   </h2>

//   <div className="space-y-6">

//     {/* Q1 */}
//     <div className="bg-white rounded-2xl shadow-lg border-l-4 border-green-500 p-6 transition-all hover:shadow-xl">
//       <h3 className="text-xl font-semibold text-green-800 mb-2">
//         ❓ What is the deadline for submitting assignments?
//       </h3>
//       <p className="text-gray-700 leading-relaxed">
//         All assignments must be submitted by <strong>Sunday 11:59 PM</strong> each week. Late submissions may not be accepted.
//       </p>
//     </div>

//     {/* Q2 */}
//     <div className="bg-white rounded-2xl shadow-lg border-l-4 border-green-500 p-6 transition-all hover:shadow-xl">
//       <h3 className="text-xl font-semibold text-green-800 mb-2">
//         ❓ Where should I upload my assignment?
//       </h3>
//       <p className="text-gray-700 leading-relaxed">
//         Please upload your assignment in the <strong>"Submit Assignment"</strong> section inside your dashboard. Accepted formats are <strong>PDF</strong> or <strong>DOCX</strong>.
//       </p>
//     </div>

//     {/* Q3 */}
//     <div className="bg-white rounded-2xl shadow-lg border-l-4 border-green-500 p-6 transition-all hover:shadow-xl">
//       <h3 className="text-xl font-semibold text-green-800 mb-2">
//         ❓ What happens if I miss an assignment?
//       </h3>
//       <p className="text-gray-700 leading-relaxed">
//         If you miss an assignment, you should <strong>contact your teacher immediately</strong>. Make-up submissions are sometimes allowed with valid reasons.
//       </p>
//     </div>

//     {/* Q4 */}
//     <div className="bg-white rounded-2xl shadow-lg border-l-4 border-green-500 p-6 transition-all hover:shadow-xl">
//       <h3 className="text-xl font-semibold text-green-800 mb-2">
//         ❓ How are assignments graded?
//       </h3>
//       <p className="text-gray-700 leading-relaxed">
//         Assignments are graded based on <strong>accuracy</strong>, <strong>originality</strong>, <strong>formatting</strong>, and <strong>timely submission</strong>. Each carries specific marks.
//       </p>
//     </div>

//     {/* Q5 */}
//     <div className="bg-white rounded-2xl shadow-lg border-l-4 border-green-500 p-6 transition-all hover:shadow-xl">
//       <h3 className="text-xl font-semibold text-green-800 mb-2">
//         ❓ Can I edit my assignment after submission?
//       </h3>
//       <p className="text-gray-700 leading-relaxed">
//         No, once you submit your assignment, <strong>you cannot edit it</strong>. Please double-check everything before uploading.
//       </p>
//     </div>

//   </div>
// </div>


//         </div>
//     );
// };

// export default FAQ;


import React from 'react';

const FAQ = () => {
    return (
        <div>
            <div className="max-w-5xl mx-auto px-6 py-14 bg-gradient-to-b from-green-50 to-white rounded-xl shadow-md">
  <h2 className="text-4xl font-bold text-center text-green-700 mb-12">
     FAQ (Questions & Answers)
  </h2>

  <div className="space-y-6">

    {/* FAQ 1 */}
    <div className="bg-white border border-green-200 rounded-xl shadow-sm p-6 hover:shadow-md transition duration-300">
      <h3 className="text-xl font-semibold text-green-800 flex items-start gap-2">
        <span>❓</span> What is the deadline for submitting assignments?
      </h3>
      <p className="text-gray-700 mt-2 leading-relaxed">
        The deadline is <strong>every Sunday at 11:59 PM</strong>. Try to submit on time as late submissions may not be accepted without valid reasons.
      </p>
    </div>

    {/* FAQ 2 */}
    <div className="bg-white border border-green-200 rounded-xl shadow-sm p-6 hover:shadow-md transition duration-300">
      <h3 className="text-xl font-semibold text-green-800 flex items-start gap-2">
        <span>❓</span> Where should I upload my assignment?
      </h3>
      <p className="text-gray-700 mt-2 leading-relaxed">
        Go to your <strong>dashboard</strong> and click on the <strong>"Submit Assignment"</strong> section. Upload as PDF or DOCX format.
      </p>
    </div>

    {/* FAQ 3 */}
    <div className="bg-white border border-green-200 rounded-xl shadow-sm p-6 hover:shadow-md transition duration-300">
      <h3 className="text-xl font-semibold text-green-800 flex items-start gap-2">
        <span>❓</span> What if I miss an assignment?
      </h3>
      <p className="text-gray-700 mt-2 leading-relaxed">
        Immediately <strong>inform your teacher</strong>. If your reason is valid, they might allow a late submission.
      </p>
    </div>

    {/* FAQ 4 */}
    <div className="bg-white border border-green-200 rounded-xl shadow-sm p-6 hover:shadow-md transition duration-300">
      <h3 className="text-xl font-semibold text-green-800 flex items-start gap-2">
        <span>❓</span> How are assignments graded?
      </h3>
      <p className="text-gray-700 mt-2 leading-relaxed">
        Grading is based on <strong>accuracy, creativity, structure, and timely submission</strong>. Each section has its own marks.
      </p>
    </div>

    {/* FAQ 5 */}
    <div className="bg-white border border-green-200 rounded-xl shadow-sm p-6 hover:shadow-md transition duration-300">
      <h3 className="text-xl font-semibold text-green-800 flex items-start gap-2">
        <span>❓</span> Can I resubmit my assignment after uploading?
      </h3>
      <p className="text-gray-700 mt-2 leading-relaxed">
        No. Once submitted, assignments <strong>cannot be edited or resubmitted</strong>. Please double-check your work before uploading.
      </p>
    </div>

  </div>
</div>

        </div>
    );
};

export default FAQ;