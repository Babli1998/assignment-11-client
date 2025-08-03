

import React, { use } from 'react';
import { useParams } from 'react-router';
import ViewCard from './ViewCard';


const fetchData = fetch('https://studyserver-phi.vercel.app/studys')
.then(res => res.json())


const ViewDetails = () => {
	
  const data = use(fetchData)

//   const {id} = useParams()

//   const viewdatas = data.find(viewdata => viewdata._id == id)
//   const {title,photo,level,_id} = viewdatas;
    



    return (
        <div>
            
{/* <div className="card card-side bg-red-50 shadow-sm">
  <figure>
    <img
      src={photo}
      alt="" />
  </figure>
  <div className="card-body font-bold text-2xl">
    <h2 className="card-title">Title: {title}</h2>
    
    <p> Level:{level}</p>
    <p>{}</p>
    <p>{}</p>
    <p>{}</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary">X</button>
    </div>
  </div>
</div> */}

 <div className="bg-[#edf2ed] py-20">
	 <div className="w-11/12 mx-auto">



        <div className="container p-2 mx-auto sm:p-4 dark:text-gray-800">
	
	<div className="overflow-x-auto">
		<table className="min-w-full text-xs">
			<colgroup>
				<col />
				<col />
				<col />
				<col />
				<col />
				<col className="w-24" />
			</colgroup>
			<thead className="dark:bg-gray-300">
				<tr className="text-left text-xl">
					{/* <th className="p-3">Photo</th> */}
					{/* <th className="p-3">Title</th>
					
					<th className="p-3">Location</th>
					<th className="p-3">LifeStyle</th>
					<th className="p-3"></th>
					<th className="p-3"></th> */}
					
				</tr>
			</thead>
			<tbody>
				{
                  data.map(list=> <ViewCard key={list._id} list={list}></ViewCard>  )
                }
			
			</tbody>
		</table>
	</div>
</div>


    </div>
   </div>
            
        </div>
    );
};

export default ViewDetails;




// chatgp


// import React, { use } from "react";
// import { useParams } from "react-router";
// import ViewCard from "./ViewCard";

// const fetchData = fetch("https://studyserver-phi.vercel.app/studys").then((res) =>
//   res.json()
// );

// const ViewDetails = () => {
//   const data = use(fetchData);

//   return (
//     <div className="bg-[#edf2ed] py-20">
//       <div className="w-11/12 mx-auto">
//         <div className="container p-2 mx-auto sm:p-4 dark:text-gray-800">
//           <div className="overflow-x-auto">
//             <table className="min-w-full text-xs">
//               <thead className="dark:bg-gray-300">
//                 <tr className="text-left text-xl">
//                   {/* Headers are skipped */}
//                 </tr>
//               </thead>
//               <tbody>
//                 {data.map((list) => (
//                   <ViewCard key={list._id} list={list} />
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ViewDetails;
