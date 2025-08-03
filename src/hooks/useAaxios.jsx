import axios from "axios";

const axiosInstance = axios.create({
    baseURL: `https://studyserver-phi.vercel.app`
})

const useAxios = () => {
    return axiosInstance;
};

export default useAxios;
