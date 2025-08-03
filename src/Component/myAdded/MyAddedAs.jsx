

// nai
// add con/na
// myadded assignment
import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import StudyCard from '../studycard/StudyCard';

const MyAddedAs = () => {
  const data = useLoaderData()
const [studys, setStudys] = useState(data?.data || [])
console.log(studys)



    return (
        <div>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-1 py-12'>
            

            {studys.map(study =>(
              <StudyCard key={study._id} study={study}></StudyCard>

            ) )}
        </div>
        </div>
    );
};

export default MyAddedAs;