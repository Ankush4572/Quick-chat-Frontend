import axios from "axios";

export const url = "https://backend-server-5osd.onrender.com";

export const axiosInstance = axios.create({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});
