import axios from "axios";

const axiosClient = axios.create({
  baseURL: "/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json"
  }
});

let authFailureHandler = () => {};

export const setAuthFailureHandler = (handler) => {
  authFailureHandler = handler;
};

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const requestUrl = error.config?.url || "";

    // Login errors (such as an incorrect password) must remain form errors.
    // Only failures from protected endpoints invalidate the active session.
    const isPublicAuthRequest =
      requestUrl.includes("/auth/login") ||
      requestUrl.includes("/auth/register");

    if (status === 401 && !isPublicAuthRequest) {
      authFailureHandler();
    }

    return Promise.reject(error);
  }
);

export default axiosClient;
