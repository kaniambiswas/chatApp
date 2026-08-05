import express from "express";
import { checkAuth, login, sigup, updateProfile } from "../controller/userController.js";
import { protectRoute } from "../middleware/auth.js";




const userRouter = express.Router();

userRouter.post("/signup",sigup);
userRouter.post("/login",login);
userRouter.put("/update-profile",protectRoute,updateProfile);
userRouter.get("/check",protectRoute,checkAuth);

export default userRouter;