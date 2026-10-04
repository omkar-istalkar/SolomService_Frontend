import axios from "axios";

const envMode = import.meta.env.VITE_DEV || "local";
const APP_URL =
    envMode === "local"
        ? import.meta.env.VITE_BACKEND_LOCAL_URL
        : import.meta.env.VITE_BACKEND_ONLINE_URL;

const PUBLIC_ENDPOINTS = [
    "/",
    "/api/users/login-user",
    "/api/users/register-user"
    
];

const getStoredUser = () => {
    try {
        const storedUser = localStorage.getItem("user");

        if (!storedUser) {
            return null;
        }

        const parsedUser = JSON.parse(storedUser);
        return parsedUser && typeof parsedUser === "object" ? parsedUser : null;
    } catch (error) {
        console.error("Error parsing stored user:", error);
        return null;
    }
};

const api = axios.create({
    baseURL: APP_URL,
    headers: {
        "ngrok-skip-browser-warning": "true"
    }
});

api.interceptors.request.use((config) => {
    const requestUrl = config.url || "";
    const isPublicRequest = PUBLIC_ENDPOINTS.some((endpoint) => {
        if (requestUrl === endpoint) return true;
        if (requestUrl.startsWith(`${endpoint}?`)) return true;
        return false;
    });

    if (isPublicRequest) {
        return config;
    }

    const user = getStoredUser();
    const token = user?.token;

    if (token) {
        config.headers = {
            ...config.headers,
            Authorization: `Bearer ${token}`
        };
    } else {
        delete config.headers.Authorization;
    }

    return config;
});

export default api;