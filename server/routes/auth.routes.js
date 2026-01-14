import express from "express";
import protect from "../middleware/auth.middleware.js";
import { loginUser, logoutUser, registerUser } from "../controllers/auth.controllers.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", protect, logoutUser);

export default router;
