/** @format */

import express from "express";
import {
	createLesson,
	deleteLesson,
	getLessonById,
	getLessons,
	updateLesson,
} from "../controllers/lessonController";
import {
	createSection,
	deleteSection,
	getSectionById,
	getSections,
	updateSection,
} from "../controllers/sectionController";
import {authorize, protect} from "../middleware/auth";
import {ERole} from "../types";

const router = express.Router();

// Public
router.get("/sections", getSections);
router.get("/sections/:id", getSectionById);

// Instructor only
router.post(
	"/sections",
	protect,
	authorize(ERole.INSTRUCTOR, ERole.ADMIN),
	createSection,
);
router.put(
	"/sections/:id",
	protect,
	authorize(ERole.INSTRUCTOR, ERole.ADMIN),
	updateSection,
);
router.delete(
	"/sections/:id",
	protect,
	authorize(ERole.INSTRUCTOR, ERole.ADMIN),
	deleteSection,
);

// ===== LESSON ROUTES =====

// Public (with restrictions)
router.get("/lessons", getLessons);
router.get("/lessons/:id", getLessonById);

// Instructor only
router.post(
	"/lessons",
	protect,
	authorize(ERole.INSTRUCTOR, ERole.ADMIN),
	createLesson,
);
router.put(
	"/lessons/:id",
	protect,
	authorize(ERole.INSTRUCTOR, ERole.ADMIN),
	updateLesson,
);
router.delete(
	"/lessons/:id",
	protect,
	authorize(ERole.INSTRUCTOR, ERole.ADMIN),
	deleteLesson,
);

export default router;
