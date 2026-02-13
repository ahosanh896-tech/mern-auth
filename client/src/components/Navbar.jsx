import React from "react";
import { AppLogo } from "../Icon.jsx";

const Navbar = () => {
  return (
    <div>
      <AppLogo className="w-28 sm:w-32" />
      <button>Login</button>
    </div>
  );
};

export default Navbar;
