import express from "express";
import { registerUser, loginUser } from "../controllers/auth.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { getMyProfile, updateProfile, changePassword } from './../controllers/user.controller.js';
const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);




router.get("/me", protect, getMyProfile);
router.put("/update", protect, updateProfile);
router.put("/change-password", protect, changePassword);

export default router;
