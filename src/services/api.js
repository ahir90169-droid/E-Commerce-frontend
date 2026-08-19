
import axios from "axios";

// =====================================
// API CONFIG
// =====================================

const API = axios.create({

    baseURL: "http://localhost:3001"

});


// =====================================
// SEND TOKEN WITH EVERY REQUEST
// =====================================

API.interceptors.request.use(

    (config) => {

        const token = localStorage.getItem("token");

        console.log("API TOKEN:", token);


        if (token) {

            config.headers.Authorization =
                `Bearer ${token}`;

        }


        return config;

    },

    (error) => {

        return Promise.reject(error);

    }

);


export default API;
