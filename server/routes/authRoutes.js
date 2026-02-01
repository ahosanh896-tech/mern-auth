import express from "express";
import {
  login,
  logout,
  register,
  sendVerifyOtp,
  verifyEmail,
  isAuthenticated,
} from "../controllers/authController.js";
import userAuth from "../middleware/userAuth.js";

const authRouter = express.Router();

authRouter.post("/register", register);
authRouter.post("/login", login);
authRouter.post("/logout", logout);

//use userAuth for Find the user, Generate & store OTP
authRouter.post("/send-verify-otp", userAuth, sendVerifyOtp);

// use userAuth for Match OTP to the correct user and Mark that user as verified
authRouter.post("/verify-account", userAuth, verifyEmail);

//Check if user is authenticated using the middleware
authRouter.post("/is-auth", userAuth, isAuthenticated);

export default authRouter;
