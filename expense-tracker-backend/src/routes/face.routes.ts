import { Router } from "express";
import { upload } from "../config/multer";
import {
  registerFace,
  verifyFace,
} from "../controllers/face.controller";
import authMiddleware from "../middleware/auth.middleware";

const router = Router();

router.post(
  "/register",
  authMiddleware,
  upload.single("image"),
  registerFace
);

router.post(
  "/verify",
  authMiddleware,
  upload.single("image"),
  verifyFace
);

export default router;