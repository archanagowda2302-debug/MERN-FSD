
import {
  createContext,
  useContext,
  useState
} from "react";

import { useNavigate } from "react-router";

import {
  registerUser,
  loginUser
} from "../api/authApi";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("guest");

  const navigate = useNavigate();

  // Register
  const register = async (formData) => {
    const response = await registerUser({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      age: Number(formData.age)
    });

    return response;
  };

  // Login
  const login = async (formData) => {
    const response = await loginUser(formData);

    const loggedInUser =
      response.data.user ||
      response.data.data?.user ||
      response.data.data;

    if (!loggedInUser) {
      throw new Error("User details not received from backend");
    }

    setUser(loggedInUser);
    setStatus("authenticated");

    navigate("/dashboard", { replace: true });

    return response;
  };

  // Logout (local logout)
  const logout = () => {
    setUser(null);
    setStatus("guest");

    navigate("/login", { replace: true });
  };

  // Reload profile from current frontend state
  const reloadProfile = async () => {
    return user;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        status,
        register,
        login,
        logout,
        reloadProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
