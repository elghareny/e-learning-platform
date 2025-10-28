/** @format */

import {Types} from "mongoose";
import Course from "../models/Course";
import Enrollment from "../models/Enrollment";
import Lesson from "../models/Lesson";
import LessonProgress from "../models/LessonProgress";
import Section from "../models/Section";
import {IEnrollment, ILessonProgress} from "../types";
import {
	BadRequestError,
	NotFoundError,
	UnauthorizedError,
} from "../utils/errors";

class EnrollmentService {
	async enrollCourse(
		courseId: string | Types.ObjectId,
		userId: Types.ObjectId,
	): Promise<IEnrollment> {
		const course = await Course.findById(courseId);
		if (!course) {
			throw new NotFoundError("Course not found");
		}

		const existingEnrollment = await Enrollment.findOne({
			user: userId,
			course: courseId,
		});
		if (existingEnrollment) {
			throw new BadRequestError("You are already enrolled in this course");
		}
		const enrollment = await Enrollment.create({
			user: userId,
			course: courseId,
		});

		const sections = await Section.find({course: courseId});
		const sectionIds = sections.map((section) => section._id);
		const lessons = await Lesson.find({section: {$in: sectionIds}});
		if (lessons.length > 0) {
			const lessonProgressData: any = lessons.map((lesson) => ({
				enrollment: enrollment._id,
				lesson: lesson._id,
				isCompleted: false,
				watchDuration: 0,
			}));
			await LessonProgress.insertMany(lessonProgressData);
		}
		return enrollment;
	}

	async getMyEnrollments(userId: Types.ObjectId): Promise<IEnrollment[]> {
		const enrollments = await Enrollment.find({user: userId})
			.populate({
				path: "course",
				select: "title description thumbnail category level instructor",
				populate: {
					path: "instructor",
					select: "name avatar",
				},
			})
			.sort({enrolledAt: -1});
		return enrollments;
	}

	async getEnrollmentDetails(
		enrollmentId: string | Types.ObjectId,
		userId: Types.ObjectId,
	): Promise<IEnrollment> {
		const enrollment = await Enrollment.findById(enrollmentId)
			.populate({
				path: "course",
				populate: {
					path: "instructor",
					select: "name avatar bio",
				},
			})
			.populate("user");
		if (!enrollment) {
			throw new NotFoundError("Enrollment not found");
		}

		if (enrollment.user.toString() !== userId.toString()) {
			throw new UnauthorizedError(
				"You are not authorized to view this enrollment",
			);
		}
		return enrollment;
	}

	async updateLessonProgress(
		lessonProgressId: string | Types.ObjectId,
		watchDuration: number,
		userId: Types.ObjectId,
	): Promise<ILessonProgress> {
		let progress = await LessonProgress.findById(lessonProgressId).populate(
			"enrollment",
		);
		if (!progress) {
			throw new NotFoundError("Lesson progress not found");
		}
		const enrollment = progress.enrollment as any;
		if (enrollment.user.toString() !== userId.toString()) {
			throw new UnauthorizedError(
				"You are not authorized to update this lesson progress",
			);
		}
		progress.watchDuration = watchDuration || progress.watchDuration;
		progress.lastWatchedAt = new Date();

		const lesson = await Lesson.findById(progress.lesson);
		if (lesson && watchDuration >= lesson.duration! * 0.9) {
			progress.isCompleted = true;
		}

		await progress.save();

		const allProgress = await LessonProgress.find({enrollment: enrollment._id});
		const completedCount = allProgress.filter(
			(progress) => progress.isCompleted,
		).length;
		const progressPercentage = Math.round(
			(completedCount / allProgress.length) * 100,
		);

		await Enrollment.findByIdAndUpdate(enrollment._id, {progressPercentage});

		return progress;
	}

	async getCourseProgress(
		enrollmentId: string | Types.ObjectId,
		userId: Types.ObjectId,
	): Promise<ILessonProgress[]> {
		if (!enrollmentId) throw new BadRequestError("Enrollment id is required");
		const enrollments = await Enrollment.findById(userId);
		if (!enrollments) throw new NotFoundError("Enrollment not found");

		if (enrollments.user.toString() !== userId.toString())
			throw new UnauthorizedError(
				"You are not authorized to view this enrollment",
			);

		const progress = await LessonProgress.find({
			enrollment: enrollmentId,
		}).populate("lesson");
		return progress;
	}

	async checkEnrollment(
		courseId: string | Types.ObjectId,
		userId: Types.ObjectId,
	): Promise<IEnrollment> {
		const enrollment = await Enrollment.findOne({
			course: courseId,
			user: userId,
		});
		if (!enrollment) throw new NotFoundError("Enrollment not found");
		if (enrollment.user.toString() !== userId.toString())
			throw new UnauthorizedError(
				"You are not authorized to view this enrollment",
			);
		return enrollment;
	}

	async unenrollCourse(
		enrollmentId: string | Types.ObjectId,
		userId: Types.ObjectId,
	) {
		const enrollment = await Enrollment.findById(enrollmentId);
		if (!enrollment) throw new NotFoundError("Enrollment not found");
		if (enrollment.user.toString() !== userId.toString())
			throw new UnauthorizedError(
				"You are not authorized to view this enrollment",
			);

		await LessonProgress.deleteMany({enrollment: enrollmentId});
		await enrollment.deleteOne();
	}
}

export default new EnrollmentService();
