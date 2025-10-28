/** @format */

import express from "express";
import {
	checkEnrollment,
	enrollCourse,
	getCourseProgress,
	getEnrollmentDetails,
	getMyEnrollments,
	unenrollCourse,
	updateLessonProgress,
} from "../controllers/enrollmentController";
import {authorize, protect} from "../middleware/auth";
import {ERole} from "../types";

const router = express.Router();

// Student routes
router.post("/", protect, authorize(ERole.STUDENT), enrollCourse);
router.get("/my-courses", protect, authorize(ERole.STUDENT), getMyEnrollments);
router.get(
	"/check/:courseId",
	protect,
	authorize(ERole.STUDENT),
	checkEnrollment,
);
router.get(
	"/:enrollmentId",
	protect,
	authorize(ERole.STUDENT),
	getEnrollmentDetails,
);
router.get(
	"/:enrollmentId/progress",
	protect,
	authorize(ERole.STUDENT),
	getCourseProgress,
);
router.put(
	"/progress/:lessonProgressId",
	protect,
	authorize(ERole.STUDENT),
	updateLessonProgress,
);
router.delete(
	"/:enrollmentId",
	protect,
	authorize(ERole.STUDENT),
	unenrollCourse,
);

export default router;
