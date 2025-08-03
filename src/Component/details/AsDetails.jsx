// ace view/ami sese
// view theke asve

// roomcard add kaj

import React, { use } from 'react';
import {  Link, useParams } from 'react-router';
// import { useLoaderData, useParams } from 'react-router';

const fetchData =  fetch("https://studyserver-phi.vercel.app/studys")
.then(res=>res.json())


const AsDetails = () => {

const data = use(fetchData)
const {id} = useParams() 

const studydatas = data.find(studydata=>studydata._id==id)


const {title,level,mark,photo,description} = studydatas

// const {title,level,mark,photo,description,feedback,obtain,status} = studydatas

	return (
		<div>
			
{/* <p>{title}</p>
<h1>hello</h1> */}


<div className="card card-side bg-red-50 shadow-sm">
  <figure>
    <img
      src={photo}
      alt="" />
  </figure>
  <div className="card-body font-bold text-2xl">
    <h2 className="card-title">Title: {title}</h2>
    <p>Level: {level}</p>
    <p> Mark: {mark}</p>
    {/* <p> ObtainMark: {obtain}</p>
    <p> Feedback: {feedback}</p>
    <p> Status: {status}</p> */}

    <p>Description: {description}</p>
    <p>{}</p>
    <div className="card-actions justify-end">
      {/* <button className="btn btn-primary">X</button> */}
      <button className="btn btn-primary"><Link to='/assignment-details'>Take Assighnment</Link></button>
    </div>
  </div>
</div>


		</div>
	);
};

export default AsDetails;

// 22

// import React, { use } from 'react';
// import { AuthContext } from '../../context/AuthContext';
// import { useLoaderData } from 'react-router';

// const AsDetails = () => {

//   const {user} = use(AuthContext)

//     const {name,title,level,mark,_id,photo,date,email} = useLoaderData();
   
//     console.log(useLoaderData)

//     return (
//         <div>
            
//  <div className="card-body font-bold text-2xl">
//     <h2 className="card-title">Title: {title}</h2>
//     <p>location: {level}</p>
//     <p> roomtype: {mark}</p>
//    {/* <p>lifestyle: {lifestyle}</p>
// //     <p>contact: {contact}</p> */}
// </div>

//         </div>
//     );
// };

// export default AsDetails;