import React, { useEffect } from "react";
import { useAuth } from "../data/hooks/useAuth";

import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const Home = () => {
  const { setUser } = useAuth();

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get("token");
    const user = urlParams.get("user");

    if (token && user) {
      const decodedUser = JSON.parse(decodeURIComponent(user));
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(decodedUser));
      setUser(decodedUser);

      // Clean URL
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, [setUser]);

  return (
    <>
      <TopBar />
      <Dashboard />
    </>
  );
};

export default Home;
