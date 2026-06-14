import { Router } from "express";
import authMiddleware from "../../middlewares/auth.middleware.js";
import { dealerController } from "./dealer.controller.js";

const dealerRouter = Router();

dealerRouter.patch("/profile", authMiddleware, dealerController.updateProfile);
dealerRouter.get("/profile", authMiddleware, dealerController.getProfile);

export default dealerRouter;
