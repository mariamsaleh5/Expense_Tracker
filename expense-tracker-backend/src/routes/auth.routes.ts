import { Router } from "express";
import authController from "../controllers/auth.controller";
import authMiddleware from "../middleware/auth.middleware";
import validate from "../middleware/validate.middleware";

import { registerSchema, loginSchema } from "../validations/auth.validation";
const router = Router();

router.post(
  "/register",
  validate(registerSchema),
  authController.register
);
router.get("/profile", authMiddleware, authController.profile);
router.post(
  "/login",
  validate(loginSchema),
  authController.login
);
export default router;