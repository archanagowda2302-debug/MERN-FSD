
import axiosClient from "./axiosClient";

export const registerUser = (userData) =>
  axiosClient.post("/auth/register", userData, {
    skipAuthFailureHandler: true,
  });

export const loginUser = (userData) =>
  axiosClient.post("/auth/login", userData, {
    skipAuthFailureHandler: true,
  });

export const getCurrentUser = (skipAuthFailureHandler = false) =>
  axiosClient.get("/auth/me", {
    skipAuthFailureHandler,
  });

export const logoutUser = () =>
  axiosClient.post(
    "/auth/logout",
    {},
    {
      skipAuthFailureHandler: true,
    }
  );
