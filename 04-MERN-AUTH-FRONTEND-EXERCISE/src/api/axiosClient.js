
import axios from "axios";

const axiosClient = axios.create({
  baseURL: "/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Handle authentication failures
let authFailureHandler = () => {};

export const setAuthFailureHandler = (handler) => {
  authFailureHandler = handler;
};

// Response interceptor
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      authFailureHandler();
    }

    return Promise.reject(error);
  }
);

export default axiosClient;
