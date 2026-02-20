import React from "react";
import { useState } from "react";
import { AppLogo, Mail } from "../Icon.jsx";
import { useNavigate } from "react-router-dom";

const ResetPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  return (
    <div className="flex items-center justify-center min-h-screen  bg-gradient-to-br from-blue-200 to-purple-400">
      <AppLogo
        onClick={() => navigate("/")}
        className="absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer "
      />

      {/* enter email id to send reset password link */}
      <form className="bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm">
        <h1 className="text-white text-2xl font-semibold text-center mb-4">
          Reset password
        </h1>
        <p className="text-center mb-6 text-indigo-300">
          Enter your registered email address
        </p>
        <div className="mb-6 flex items-center bg-[#333A5C] gap-3 w-full px-5 py-2.5 rounded-full ">
          <Mail className="w-5 h-5 text-gray-400" />
          <input
            placeholder="Email id"
            className="bg-transparent outline-none text-white"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <button className="w-full py-2.5 bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-md mt-3">
          Submit
        </button>
      </form>
    </div>
  );
};

export default ResetPassword;
