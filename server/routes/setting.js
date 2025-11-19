import express from "express";
import { updatePassword } from "../controllers/settingController.js";
import authMiddleware from "../middleware/authMiddleware.js"; // If you already have JWT middleware

const router = express.Router();

// Protected route - only logged-in user can update password
router.put("/update-password", authMiddleware, updatePassword);
router.put("/update-password", authMiddleware, (req, res, next) => {
  console.log("PUT /api/setting/update-password reached, user:", req.user);
  next();
}, updatePassword);
export default router;
