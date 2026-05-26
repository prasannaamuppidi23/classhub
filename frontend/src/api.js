import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // backend URL
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Attach token automatically to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers["x-auth-token"] = token;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ✅ Optional: handle global errors (like unauthorized)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Example: if token expired or unauthorized
    if (error.response && error.response.status === 401) {
      console.log("Unauthorized! Please login again.");
      // you can also redirect user here if needed
    }

    return Promise.reject(error);
  }
);

export default api;