import { createContext, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FRONTEND_URL } from "../../config";
import { useLocalStorage } from "./useLocalStorage";
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useLocalStorage("user", null);
  const navigate = useNavigate();

  const login = async (data) => {
    setUser(data);
    navigate("/");
  };

  const logout = () => {
    const homeUrl = new URL("/", FRONTEND_URL);
    homeUrl.searchParams.set("signedOut", "1");

    setUser(null);
    window.localStorage.removeItem("user");
    window.localStorage.removeItem("token");
    window.location.replace(homeUrl.href);
  };

  const value = { user, setUser, login, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};
