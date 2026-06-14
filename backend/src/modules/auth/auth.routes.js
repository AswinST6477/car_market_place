import { Router } from "express";
import { googleSignIn } from "./auth.controller.js";

const authRouter = Router();

authRouter.post("/signin/google", googleSignIn);
export default authRouter;
