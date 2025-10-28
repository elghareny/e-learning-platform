/** @format */

import express from "express";
import {
	createCourse,
	deleteCourse,
	getCourseById,
	getCourses,
	getInstructorCourses,
	togglePublished,
	updateCourse,
} from "../controllers/courseController";
import {authorize, protect} from "../middleware/auth";
import {ERole} from "../types";

const router = express.Router();

router.get("/", getCourses);
router.get("/:id", getCourseById);

router.post(
	"/",
	protect,
	authorize(ERole.INSTRUCTOR, ERole.ADMIN),
	createCourse,
);
router.get(
	"/:instructorId/my-courses",
	protect,
	authorize(ERole.INSTRUCTOR, ERole.ADMIN),
	getInstructorCourses,
);

router.put(
	"/:id",
	protect,
	authorize(ERole.INSTRUCTOR, ERole.ADMIN),
	updateCourse,
);
router.delete(
	"/:id",
	protect,
	authorize(ERole.INSTRUCTOR, ERole.ADMIN),
	deleteCourse,
);
router.put(
	"/:id/publish",
	protect,
	authorize(ERole.INSTRUCTOR, ERole.ADMIN),
	togglePublished,
);

export default router;
