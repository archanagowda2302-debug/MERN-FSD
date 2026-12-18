import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState
} from "react";
import { useNavigate } from "react-router";

import {
  registerUser,
  loginUser,
  getCurrentUser,
  logoutUser
} from "../api/authApi";
import { setAuthFailureHandler } from "../api/axiosClient";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");
  const navigate = useNavigate();

  const handleAuthFailure = useCallback(() => {
    setUser(null);
    setStatus("guest");
  }, []);

  // Restore the session from the HttpOnly cookie on every app load.
  useEffect(() => {
    let active = true;

    setAuthFailureHandler(handleAuthFailure);

    const restoreSession = async () => {
      try {
        const response = await getCurrentUser();
        const currentUser =
          response.data?.user ??
          response.data?.data?.user ??
          response.data?.data ??
          null;

        if (!currentUser) {
          throw new Error("User details were not returned by /auth/me");
        }

        if (active) {
          setUser(currentUser);
          setStatus("authenticated");
        }
      } catch (error) {
        // A 401 here is the expected response for a guest.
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
  }, [handleAuthFailure]);

  const register = async (formData) => {
    return registerUser({
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      password: formData.password,
      age: Number(formData.age)
    });
  };

  const login = async (formData) => {
    const response = await loginUser({
      email: formData.email.trim().toLowerCase(),
      password: formData.password
    });

    const loggedInUser =
      response.data?.user ??
      response.data?.data?.user ??
      response.data?.data ??
      null;

    if (!loggedInUser) {
      throw new Error("User details not received from backend");
    }

    setUser(loggedInUser);
    setStatus("authenticated");
    navigate("/dashboard", { replace: true });

    return response;
  };

  const logout = async () => {
    try {
      await logoutUser();
    } finally {
      setUser(null);
      setStatus("guest");
      navigate("/login", { replace: true });
    }
  };

  const reloadProfile = async () => {
    const response = await getCurrentUser();
    const currentUser =
      response.data?.user ??
      response.data?.data?.user ??
      response.data?.data ??
      null;

    if (!currentUser) {
      throw new Error("User details not received from backend");
    }

    setUser(currentUser);
    setStatus("authenticated");
    return currentUser;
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
