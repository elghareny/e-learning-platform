/** @format */

import {Types} from "mongoose";
import Course from "../models/Course";
import Lesson from "../models/Lesson";
import Section from "../models/Section";
import {ILesson} from "../types";
import {NotFoundError, UnauthorizedError} from "../utils/errors";

class lessonService {
	async createLesson(
		data: Partial<ILesson>,
		sectionId: string | Types.ObjectId,
		userId: Types.ObjectId,
	): Promise<ILesson> {
		const {title, description, videoUrl, duration, order, isFree} = data;
		const section = await Section.findById(sectionId);
		if (!section) {
			throw new NotFoundError("Section not found");
		}

		const course = await Course.findById(section.course);
		if (!course) {
			throw new NotFoundError("Course not found");
		}

		if (course.instructor.toString() !== userId.toString()) {
			throw new UnauthorizedError("You are not authorized to create a lesson");
		}

		const lesson = await Lesson.create({
			section: sectionId,
			title,
			description,
			videoUrl,
			duration,
			order,
			isFree,
		});
		return lesson;
	}

	async getLessons(
		sectionId: string | Types.ObjectId,
		userId: Types.ObjectId,
	): Promise<ILesson[]> {
		if (!sectionId) {
			throw new NotFoundError("Section id is required");
		}

		const section = await Section.findById(sectionId);
		const course = await Course.findById(section?.course);

		const isInstructor = course?.instructor.toString() === userId.toString();
		const query: any = {section: sectionId};
		if (!isInstructor) {
			query.isFree = true;
		}

		const lessons = await Lesson.find(query).sort({order: 1});
		return lessons;
	}

	async getLessonById(
		lessonId: string | Types.ObjectId,
		userId: Types.ObjectId,
	): Promise<ILesson> {
		if (!lessonId) {
			throw new NotFoundError("Lesson id is required");
		}
		const lesson = await Lesson.findById(lessonId).populate("section");
		if (!lesson) {
			throw new NotFoundError("Lesson not found");
		}

		if (!lesson.isFree) {
			const section = await Section.findById(lesson.section);
			if (!section) {
				throw new NotFoundError("Section not found");
			}
			const course = await Course.findById(section.course);
			const isInstructor = course?.instructor.toString() === userId.toString();
			const isEnrolled = false;
			if (!isInstructor && !isEnrolled) {
				throw new UnauthorizedError(
					"You are not authorized to access this lesson",
				);
			}
		}
		return lesson;
	}

	async updateLesson(
		lessonId: string | Types.ObjectId,
		data: Partial<ILesson>,
		userId: Types.ObjectId,
	): Promise<ILesson> {
		let lesson = await Lesson.findById(lessonId);
		if (!lesson) {
			throw new NotFoundError("Lesson not found");
		}
		const section = await Section.findById(lesson.section);
		if (!section) {
			throw new NotFoundError("Section not found");
		}
		const course = await Course.findById(section?.course);
		if (!course) {
			throw new NotFoundError("Course not found");
		}

		if (course.instructor.toString() !== userId.toString()) {
			throw new UnauthorizedError(
				"You are not authorized to update this lesson",
			);
		}

		lesson = await Lesson.findByIdAndUpdate(lessonId, data, {
			new: true,
			runValidators: true,
		});
		if (!lesson) {
			throw new NotFoundError("Lesson not found");
		}

		return lesson;
	}

	async deleteLesson(
		lessonId: string | Types.ObjectId,
		userId: Types.ObjectId,
	) {
		const lesson = await Lesson.findById(lessonId);
		if (!lesson) {
			throw new NotFoundError("Lesson not found");
		}
		const section = await Section.findById(lesson.section);
		if (!section) {
			throw new NotFoundError("Section not found");
		}
		const course = await Course.findById(section.course);
		if (!course) {
			throw new NotFoundError("Course not found");
		}
		if (course.instructor.toString() !== userId.toString()) {
			throw new UnauthorizedError(
				"You are not authorized to delete this lesson",
			);
		}
		await lesson.deleteOne();
	}
}

export default new lessonService();
