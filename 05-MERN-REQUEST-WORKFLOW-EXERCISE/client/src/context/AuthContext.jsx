
import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import API from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState(false);

  const saveUser = (data) => {
    const loggedInUser = {
      _id: data._id,
      name: data.name,
      email: data.email,
      age: data.age,
      role: data.role,
    };

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(loggedInUser));

    setUser(loggedInUser);
  };

  const register = async (formData) => {
    const response = await API.post("/auth/register", formData);

    saveUser(response.data.data);

    return response.data;
  };

  const login = async (formData) => {
    const response = await API.post("/auth/login", formData);

    saveUser(response.data.data);

    return response.data;
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
