/** @format */

import express from "express";
import {
	getMe,
	login,
	logout,
	register,
	updateProfile,
} from "../controllers/authController";
import {protect} from "../middleware/auth";

const router = express.Router();

router.post("/register", register);

router.post("/login", login);

router.post("/logout", protect, logout);

router.put("/me", protect, updateProfile);

router.get("/me", protect, getMe);

export default router;
