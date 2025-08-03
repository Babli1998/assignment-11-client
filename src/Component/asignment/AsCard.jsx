

// AsignmentPage
// delete ace

import React from 'react';
// import { Link, useParams } from 'react-router';
import { Link } from 'react-router';
import Swal from 'sweetalert2';

const AsCard = ({study, studys, setStudys}) => {


const {photo,_id, title, level, date, name,mark} = study;

// const {photo,_id, title, level, date, name,ObtainMark,feedback,mark} = study;
// const params = useParams(_id)

const handleDelete = (_id) =>{
console.log(_id)

Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {
// strt delete

fetch(`https://studyserver-phi.vercel.app/studys/${_id}`,{
    method:'DELETE'
})
.then( res => res.json() )
.then(data =>{
    if(data.deletedCount){


         Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
    });
    // remove the study data
 const remainingStudys = studys.filter(stu => stu._id !== _id);
 setStudys(remainingStudys);   


    }
    console.log(data)
})


   
  }
});

}
    return (

        <div>
            <div className="card card-side bg-base-100 shadow-sm border-2">
  <figure>
    <img
      src={photo}
      alt="Movie" />
  </figure>
  <div className="flex justify-around w-full mt-12">
  
   <div>
  <h2 className="card-title">{name}</h2>
 <p>{title}.</p>
    <p>{level}.</p>
    <p>{date}.</p>
    <p>{mark}.</p>

   </div>
    <div className="card-actions justify-end">
    <div className="join join-vertical space-y-2">


{/* ami sese /asdetails*/}
<Link to={`/study/${_id}`}>

{/* <Link to={`/viewdetails/${_id}`}> */}

  <button className="btn join-item">View</button>

{/* asdetails */}
</Link>



{/* <Link to={`/study/${_id}`}> */}
{/* <Link to={`/viewdetails/${_id}`}> */}
  {/* <button className="btn join-item">View</button> */}

{/* asdetails */}
{/* </Link> */}


<Link to={`/updateAs/${_id}`}>
  <button className="btn join-item">Update</button>

</Link>

  <button onClick={ ()=> handleDelete(_id)} className="btn join-item">Delete</button>
</div>
    </div>
  </div>
</div>
            
        </div>
    );
};

export default AsCard;

// npm run build firebase deploy