/** @format */

import {Types} from "mongoose";
import Course from "../models/Course";
import Section from "../models/Section";
import {ISection} from "../types";
import {
	BadRequestError,
	NotFoundError,
	UnauthorizedError,
} from "../utils/errors";

class sectionService {
	async createSection(
		data: Partial<ISection>,
		courseId: Types.ObjectId,
		userId: Types.ObjectId,
	): Promise<ISection> {
		const course = await Course.findById(courseId);

		if (!course) {
			throw new NotFoundError("Course not found");
		}

		if (course.instructor.toString() !== userId.toString()) {
			throw new UnauthorizedError("You are not authorized to create a section");
		}
		const section = await Section.create({
			course: courseId,
			title: data.title,
			description: data.description,
			order: data.order,
		});
		return section;
	}

	async getSections(courseId: string | Types.ObjectId): Promise<ISection[]> {
		if (!courseId) {
			throw new BadRequestError("Course id is required");
		}
		const sections = await Section.find({course: courseId}).sort({order: 1});
		return sections;
	}

	async getSectionById(sectionId: string | Types.ObjectId): Promise<ISection> {
		if (!sectionId) {
			throw new BadRequestError("Section id is required");
		}
		const section = await Section.findById(sectionId);
		if (!section) {
			throw new NotFoundError("Section not found");
		}
		return section;
	}

	async updateSection(
		sectionId: string | Types.ObjectId,
		data: Partial<ISection>,
		userId: Types.ObjectId,
	): Promise<ISection> {
		let section = await Section.findById(sectionId);
		if (!section) {
			throw new NotFoundError("Section not found");
		}
		const course = await Course.findById(section.course);

		if (!course) {
			throw new NotFoundError("Course not found");
		}
		if (course.instructor.toString() !== userId.toString()) {
			throw new UnauthorizedError(
				"You are not authorized to update this section",
			);
		}
		section = await Section.findByIdAndUpdate(sectionId, data, {
			new: true,
			runValidators: true,
		});
		if (!section) {
			throw new NotFoundError("Section not found");
		}
		return section;
	}

	async deleteSection(
		sectionId: string | Types.ObjectId,
		userId: Types.ObjectId,
	) {
		const section = await Section.findById(sectionId);
		if (!section) {
			throw new NotFoundError("Section not found");
		}
		const course = await Course.findById(section.course);
		if (!course) {
			throw new NotFoundError("Course not found");
		}
		if (course.instructor.toString() !== userId.toString()) {
			throw new UnauthorizedError(
				"You are not authorized to delete this section",
			);
		}
		await section.deleteOne();
	}
}

export default new sectionService();
