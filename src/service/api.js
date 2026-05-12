import axios from "axios";

const API = axios.create({
    baseURL: "https://quiz-backend-g7tx.onrender.com"
   
});

export default API;