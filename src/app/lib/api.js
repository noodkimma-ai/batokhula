// const API_URL = "http://localhost:5000/api";
// export default API_URL;

import axios from "axios";


const api = axios.create({
    baseURL : "http://localhost:5000/api",
});

api.interceptors.request.use((config) => {
  const token = 
  typeof window !== "undefined" ? sessionStorage.getItem("token"):null;

  if(token){
    config.headers.Authorization=`Bearer ${token}`;
  }
  return config;
},
(error)=>Promise.reject(error)
);

export const submitRoadReport = async(reportData) =>{
   const response = await api.post("/road-reports", reportData);

   return response.data;
}

export const getMyReports = async() =>{
  const response = await api.get("/road-reports/my-reports");
  return response.data;
}
export default api ;

