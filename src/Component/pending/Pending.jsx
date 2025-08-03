

// ekhane pending kaj hobe /support

import { } from "react";
import { useLoaderData} from "react-router";



// const fetchData =  fetch("https://studyserver-phi.vercel.app/pending")
// .then(res=>res.json())


const Pending = () => {
  

const study = useLoaderData()
console.log(study);


// const data = use(fetchData)
// const {id} = useParams() 

// const studydatas = data.find(studydata=>studydata._id==id)

const {title,level,mark,photo,description} = study

	return (
		<div>
			

ppppp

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

    <p>description: {description}</p>
    <p>{}</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary">X</button>
    </div>
  </div>
</div> 


		</div>
	);
};

export default Pending;



