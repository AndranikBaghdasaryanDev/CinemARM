import axios from "axios";

export const Axios = axios.create({
  baseURL: "http://localhost:7777",
  withCredentials: true, // Սա թողնում ենք Cookie-ների համար, բայց Authorization header-ը մեկ է պետք է
});

Axios.interceptors.request.use((config) => {
  // Ստուգիր՝ քո մոտ "token" է, թե "accessToken"
  const token = localStorage.getItem("accessToken") || localStorage.getItem("token");
  
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});