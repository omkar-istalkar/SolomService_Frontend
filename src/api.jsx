import axios from "axios";

const envMode = import.meta.env.VITE_DEV || "local";
const APP_URL =
    envMode === "local"
        ? import.meta.env.VITE_BACKEND_LOCAL_URL
        : import.meta.env.VITE_BACKEND_ONLINE_URL;

const api = axios.create({
    baseURL: APP_URL,
    headers: {
        "ngrok-skip-browser-warning": "true"
    }
});

export default api;