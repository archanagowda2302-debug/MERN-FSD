
import axiosClient from "./axiosClient";

export const registerUser = (userData) =>
  axiosClient.post("/auth/register", userData);

export const loginUser = (userData) =>
  axiosClient.post("/auth/login", userData);
