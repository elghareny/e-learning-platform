/** @format */

import {Request, Response} from "express";
import {Types} from "mongoose";
import courseService, {ISearchQuery} from "../services/courseService";
import {IUser} from "../types";

export const createCourse = async (req: Request, res: Response) => {
	try {
		const {title, description, thumbnail, price, level, category} = req.body;
		const course = await courseService.createCourse(
			{title, description, thumbnail, price, level, category},
			req.user as IUser,
		);
		return res.status(201).json({success: true, data: course});
	} catch (error: any) {
		return res
			.status(error.statusCode || 500)
			.json({success: false, message: error.message || "Server Error"});
	}
};

export const getCourses = async (req: Request, res: Response) => {
	try {
		const courses = await courseService.getCourses(req.query as ISearchQuery);
		return res.status(200).json({success: true, data: courses});
	} catch (error: any) {
		return res
			.status(error.statusCode || 500)
			.json({success: false, message: error.message || "Server Error"});
	}
};

export const getCourseById = async (req: Request, res: Response) => {
	try {
		const course = await courseService.getCourseById(req.params.id as string);
		return res.status(200).json({success: true, data: course});
	} catch (error: any) {
		return res
			.status(error.statusCode || 500)
			.json({success: false, message: error.message || "Server Error"});
	}
};

export const getInstructorCourses = async (req: Request, res: Response) => {
	try {
		const courses = await courseService.getInstructorCourses(
			req.user?._id as Types.ObjectId,
		);
		return res.status(200).json({success: true, data: courses});
	} catch (error: any) {
		return res
			.status(error.statusCode || 500)
			.json({success: false, message: error.message || "Server Error"});
	}
};

export const updateCourse = async (req: Request, res: Response) => {
	try {
		const course = await courseService.updateCourse(
			req.params.id as string,
			req.body,
			req.user as IUser,
		);
		return res.status(200).json({success: true, data: course});
	} catch (error: any) {
		return res
			.status(error.statusCode || 500)
			.json({success: false, message: error.message || "Server Error"});
	}
};

export const deleteCourse = async (req: Request, res: Response) => {
	try {
		await courseService.deleteCourse(
			req.params.id as string,
			req.user as IUser,
		);
		return res
			.status(200)
			.json({success: true, message: "Course deleted successfully"});
	} catch (error: any) {
		return res
			.status(error.statusCode || 500)
			.json({success: false, message: error.message || "Server Error"});
	}
};

export const togglePublished = async (req: Request, res: Response) => {
	try {
		await courseService.togglePublished(
			req.params.id as string,
			req.user as IUser,
		);
		return res
			.status(200)
			.json({success: true, message: "Course published successfully"});
	} catch (error: any) {
		return res
			.status(error.statusCode || 500)
			.json({success: false, message: error.message || "Server Error"});
	}
};
