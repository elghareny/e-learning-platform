/** @format */

import {Types} from "mongoose";
import Course from "../models/Course";
import {ELevel, ICourse, IUser} from "../types";

interface IInputCourse {
	title: string;
	description: string;
	thumbnail?: string;
	price: number;
	level: ELevel;
	category: string;
}

export interface ISearchQuery {
	search?: string;
	category?: string;
	level?: ELevel;
}
class courseService {
	async createCourse(data: IInputCourse, user: IUser): Promise<ICourse> {
		const {title, description, thumbnail, price, level, category} = data;

		const course = await Course.create({
			title,
			description,
			thumbnail,
			price,
			level,
			category,
			instructor: user._id,
		});
		return course;
	}

	async getCourses(query: ISearchQuery): Promise<ICourse[]> {
		const {search, category, level} = query;

		const searchQuery: any = {isPublished: true};

		if (category) {
			searchQuery.category = category;
		}

		if (level) {
			searchQuery.level = level;
		}

		if (search) {
			searchQuery.title = {$regex: search, $options: "i"};
		}

		const courses = await Course.find(searchQuery)
			.populate("instructor", "name avatar")
			.sort({createdAt: -1});
		return courses;
	}

	async getCourseById(id: string): Promise<ICourse> {
		const course = await Course.findById(id).populate(
			"instructor",
			"name avatar bio",
		);
		if (!course) {
			throw new Error("Course not found");
		}
		return course;
	}

	async getInstructorCourses(
		instructorId: Types.ObjectId | IUser,
	): Promise<ICourse[]> {
		const courses = await Course.find({instructor: instructorId}).sort({
			createdAt: -1,
		});
		if (!instructorId) {
			throw new Error("Instructor not found");
		}
		if (!courses) {
			throw new Error("Courses not found");
		}
		return courses;
	}

	async updateCourse(
		courseId: string | Types.ObjectId,
		data: Partial<ICourse>,
		user: IUser,
	): Promise<ICourse> {
		let course = await Course.findById(courseId);

		if (!course) {
			throw new Error("Course not found");
		}
		if (course.instructor.toString() !== user._id.toString()) {
			throw new Error("You are not authorized to update this course");
		}
		course = await Course.findByIdAndUpdate(courseId, data, {
			new: true,
			runValidators: true,
		});
		if (!course) {
			throw new Error("Course not found");
		}
		return course;
	}

	async deleteCourse(courseId: string | Types.ObjectId, user: IUser) {
		const course = await Course.findById(courseId);
		if (!course) {
			throw new Error("Course not found");
		}
		if (course.instructor.toString() !== user._id.toString()) {
			throw new Error("You are not authorized to delete this course");
		}
		await course.deleteOne();
	}

	async togglePublished(courseId: string | Types.ObjectId, user: IUser) {
		const course = await Course.findById(courseId);
		if (!course) {
			throw new Error("Course not found");
		}
		if (course.instructor.toString() !== user._id.toString()) {
			throw new Error("You are not authorized to toggle this course");
		}
		course.isPublished = !course.isPublished;
		course.save();
	}
}

export default new courseService();
