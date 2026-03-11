import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

/* 🔐 Attach JWT Token Automatically */
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

/* 🚨 Handle Unauthorized Globally */
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
    //   window.location.href = "/login"; // auto redirect
    }
    return Promise.reject(error);
  }
);

/* ---------- API Calls ---------- */

export const loginUser = (data) =>
  API.post(
    "/login",
    new URLSearchParams(data),   // OAuth2 requires form data
    {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    }
  );



export const getServices = () => API.get("/services/");

export const bookService = (data) => API.post("/bookings/", data);

export const getBookings = () => API.get("/bookings/");


export const updateBookingStatus = (id, status) =>
  API.put(`/bookings/${id}/status`, null, {
    params: { status },
  });


export default API;