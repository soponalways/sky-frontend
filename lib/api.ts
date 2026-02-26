import axios from "axios";

export const api = axios.create({
    baseURL: "http://localhost:3000/",
    withCredentials: true,
});
// Request interceptor to attach token dynamically
api.interceptors.request.use((config) => {
    if (typeof window !== "undefined") {
        const token = localStorage.getItem("token");
        // console.log({ token });
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }
    return config;
});