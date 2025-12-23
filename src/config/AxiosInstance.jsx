import axios from "axios";

  import {  toast } from 'react-toastify';

export const axiosInstance  = axios.create({
    baseURL:("https://fakestoreapi.com/")
})

axiosInstance.interceptors.response.use(
    (response) =>{
        toast.success("Response Success")
        return response
    },
    (error) =>{
         if(error.response.status === 404) {
            toast.error("Request not founde")
         }  else{
            toast.error("Kuch to hain bhai")
         }
    }
)