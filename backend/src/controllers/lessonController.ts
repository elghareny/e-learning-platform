/** @format */
import {Request, Response} from "express";
import {Types} from "mongoose";
import lessonService from "../services/lessonService";

export const createLesson = async (req: Request, res: Response) => {
	try {
		const {sectionId, title, description, videoUrl, duration, order, isFree} =
			req.body;
		const lesson = await lessonService.createLesson(
			{title, description, videoUrl, duration, order, isFree},
			sectionId,
			req.user?._id as Types.ObjectId,
		);
	} catch (error: any) {
		return res
			.status(error.statusCode || 500)
			.json({success: false, message: error.message || "Server Error"});
	}
};

export const getLessons = async (req: Request, res: Response) => {
	try {
		const {sectionId} = req.query;
		const lessons = await lessonService.getLessons(
			sectionId as string | Types.ObjectId,
			req.user?._id as Types.ObjectId,
		);
		return res.status(200).json({success: true, data: lessons});
	} catch (error: any) {
		return res
			.status(error.statusCode || 500)
			.json({success: false, message: error.message || "Server Error"});
	}
};

export const getLessonById = async (req: Request, res: Response) => {
	try {
		const {id} = req.params;
		const lesson = await lessonService.getLessonById(
			id as string | Types.ObjectId,
			req.user?._id as Types.ObjectId,
		);
		return res.status(200).json({success: true, data: lesson});
	} catch (error: any) {
		return res
			.status(error.statusCode || 500)
			.json({success: false, message: error.message || "Server Error"});
	}
};

export const updateLesson = async (req: Request, res: Response) => {
	try {
		const {id} = req.params;
		const {title, description, videoUrl, duration, order, isFree} = req.body;
		const lesson = await lessonService.updateLesson(
			id as string | Types.ObjectId,
			{title, description, videoUrl, duration, order, isFree},
			req.user?._id as Types.ObjectId,
		);
		return res
			.status(200)
			.json({success: true, data: lesson, message: "Lesson updated"});
	} catch (error: any) {
		return res
			.status(error.statusCode || 500)
			.json({success: false, message: error.message || "Server Error"});
	}
};

export const deleteLesson = async (req: Request, res: Response) => {
	try {
		const {id} = req.params;
		const lesson = await lessonService.deleteLesson(
			id as string | Types.ObjectId,
			req.user?._id as Types.ObjectId,
		);
		return res
			.status(200)
			.json({success: true, data: lesson, message: "Lesson deleted"});
	} catch (error: any) {
		return res
			.status(error.statusCode || 500)
			.json({success: false, message: error.message || "Server Error"});
	}
};
