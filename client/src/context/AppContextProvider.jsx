import { useState } from "react";
import { AppContent } from "./AppContext";

export const AppContextProvider = (props) => {
  // Backend base URL from .env file (Vite environment variable)
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  // State to track whether user is logged in or not
  const [isLoggedin, setIsLoggedin] = useState(false);

  // State to store logged-in user information
  const [userData, setUserData] = useState(false);

  // All global values that we want to share in the app
  const value = {
    backendUrl,
    isLoggedin,
    setIsLoggedin,
    userData,
    setUserData,
  };

  // Wrap the entire app with this provider to access global data anywhere
  return (
    <AppContent.Provider value={value}>{props.children}</AppContent.Provider>
  );
};
