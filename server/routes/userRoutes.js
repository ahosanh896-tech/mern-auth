import express from "express";
import userAuth from "../middleware/userAuth.js";
import { getUserData } from "../controllers/userController.js";

const userRouter = express.Router();

//Using userAuth for userID and Fetch the userData
userRouter.get("/data", userAuth, getUserData);

export default userRouter;
