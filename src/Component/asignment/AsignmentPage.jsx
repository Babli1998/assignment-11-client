
// ace
// asard add
// home jate// add krle sob asbe 

import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import AsCard from './AsCard';

// import useAuth from '../../hooks/useAuth';
// import useApplicationApi from '../../hooks/Api/useApplicationApi';

const AsignmentPage = () => {
    //jwt
        //   const {user} = useAuth();
        //   const {myApplicationPromise} = useApplicationApi();
        //   console.log('token in the context', user.accessToken)

    //end

    const initialstudys = useLoaderData();
    const [studys, setStudys] = useState(initialstudys);


    console.log(studys)

    return (

        <div className=''>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
{

    studys?.map(study =>
     <AsCard key={study._id} 
    
     studys = {studys}
     setStudys = {setStudys}
     
     study={study}>

     </AsCard>)

}


{/* <AsCard></AsCard> */}
 

            </div>
            
        </div>
    );
};

export default AsignmentPage;