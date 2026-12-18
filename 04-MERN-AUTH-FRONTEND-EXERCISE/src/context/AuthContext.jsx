
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { useNavigate } from "react-router";

import {
  registerUser,
  loginUser,
  getCurrentUser,
  logoutUser,
} from "../api/authApi";

import { setAuthFailureHandler } from "../api/axiosClient";

const AuthContext = createContext(null);

const getUserFromResponse = (response) => {
  const body = response.data;

  return (
    body?.data?.user ||
    body?.user ||
    body?.data ||
    null
  );
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");

  const navigate = useNavigate();

  // Restore session whenever the application starts.
  useEffect(() => {
    let active = true;

    setAuthFailureHandler(() => {
      if (!active) return;

      setUser(null);
      setStatus("guest");

      navigate("/login", {
        replace: true,
        state: {
          message: "Session expired. Please log in again.",
        },
      });
    });

    const restoreSession = async () => {
      try {
        const response = await getCurrentUser(true);

        const currentUser = getUserFromResponse(response);

        if (!currentUser) {
          throw new Error("User details not received");
        }

        if (active) {
          setUser(currentUser);
          setStatus("authenticated");
        }
      } catch (error) {
        if (active) {
          setUser(null);
          setStatus("guest");
        }
      }
    };

    restoreSession();

    return () => {
      active = false;
      setAuthFailureHandler(() => {});
    };
  }, [navigate]);

  // Register user.
  const register = async (formData) => {
    return registerUser({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      age: Number(formData.age),
    });
  };

  // Login user.
  const login = async (formData) => {
    const response = await loginUser(formData);

    const loggedInUser = getUserFromResponse(response);

    if (!loggedInUser) {
      throw new Error(
        "User details not received from backend"
      );
    }

    setUser(loggedInUser);
    setStatus("authenticated");

    navigate("/dashboard", {
      replace: true,
    });

    return response;
  };

  // Logout user through the backend.
  const logout = async () => {
    try {
      await logoutUser();
    } catch (error) {
      // Always clear local authentication state.
    } finally {
      setUser(null);
      setStatus("guest");

      navigate("/login", {
        replace: true,
      });
    }
  };

  // Fetch the latest profile from the backend.
  const reloadProfile = async () => {
    const response = await getCurrentUser();

    const updatedUser = getUserFromResponse(response);

    if (!updatedUser) {
      throw new Error("Unable to load profile");
    }

    setUser(updatedUser);
    setStatus("authenticated");

    return updatedUser;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        status,
        register,
        login,
        logout,
        reloadProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
};
