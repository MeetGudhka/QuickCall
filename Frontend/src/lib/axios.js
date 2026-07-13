
import axios from "axios";

const axiosInstance=axios.create({
   baseURL: "http://localhost:3355/api",
   withCredentials: true,  //send cookies with the request
})

export default axiosInstance;