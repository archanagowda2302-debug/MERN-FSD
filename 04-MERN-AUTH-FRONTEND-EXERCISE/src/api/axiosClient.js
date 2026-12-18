
import axios from "axios";

const axiosClient = axios.create({
  baseURL: "/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

let authFailureHandler = () => {};

export const setAuthFailureHandler = (handler) => {
  authFailureHandler = handler;
};

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const skipHandler =
      error.config?.skipAuthFailureHandler === true;

    if (status === 401 && !skipHandler) {
      authFailureHandler();
    }

    return Promise.reject(error);
  }
);

export default axiosClient;
