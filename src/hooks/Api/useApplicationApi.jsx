import React from 'react';
import useAxiosSecure from '../useAxiosSecure';

const useApplicationApi = () => {

const useAxiosSecure = useAxiosSecure();

const myApplicationPromise = email => {

// return axiosSecure.get(`/applications?email=${email}`)

return axiosSecure.get(`/studys?email=${email}`)


.then(res => res.data)

}

    return {
        myApplicationPromise
    };
};

export default useApplicationApi;