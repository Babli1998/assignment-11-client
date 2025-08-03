



// nai

import React, { use, useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { AuthContext } from '../../context/AuthContext';
import axios from 'axios';

const StudyDetails = () => {


    const {user} = use(AuthContext)
   

    const { data: study } = useLoaderData()

    const {title, level,date,name, _id, email, photo, likedBy} = study || {}
     const [liked, setLiked] = useState(likedBy.includes(user?.email))
    //  const [liked, setLiked] = useState(likedBy.includes(user?.email))
     const [likeCount, setLikeCount] = useState(likedBy.length)

    console.log(study)

    useEffect( ()=>{

        setLiked(likedBy.includes(user?.email))
    },[likedBy, user] )

// handle like/dislike

const handleLike = () =>{
 if (user?.email === email) return alert('none') 

    // handle like toggle api fetch

 axios.patch(`https://studyserver-phi.vercel.app/like/${_id}`, {email:user?.email})

.then(data => {

    console.log(data?.data)
    const isLiked = data?.data?.liked

    // update like
    setLiked( isLiked)

    // update like count
    setLikeCount(prev =>  isLiked? prev +1 : prev -1 )

})
.catch(err => {
    console.log(err)
})
 
}

// handle order
const handleOrder = ()=>{

    
}
 


    return (

        <div>
            <div className="flex flex-col md:flex-row  gap-12 justify-around items-center py-12">

          <div className='flex-1'>
 
         <img src={photo} alt="" />

          </div>

          <div className='flex-1'>

           <p>Name:{name}</p>
           <p>Level:{level}</p>
           <p>Date:{date}</p>
           <p>Likes:{likedBy.length}</p>
 


          </div>


           <div className='flex gap-4'>

           <button className='btn btn-primary'>order</button>
           
           <button onClick={handleLike} className='btn btn-secondary'>like{liked ? 'Liked': 'Like'}</button>

           </div>

            </div>


        </div>
    );
};

export default StudyDetails;