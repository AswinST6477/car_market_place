import { Router } from "express";
import authMiddleware from "../../middlewares/auth.middleware.js";
import { getProfile } from "./user.controller.js";

const userRouter = Router();

userRouter.get("/profile", authMiddleware, getProfile);

export default userRouter;
