import express from "express";
import { registerUser, loginUser, getUserProfile } from "../controller/authController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// Register
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);

//protected route
router.get("/profile", verifyToken, getUserProfile); 
export default router;
