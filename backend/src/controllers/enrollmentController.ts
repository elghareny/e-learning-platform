/** @format */

import {Request, Response} from "express";
import {Types} from "mongoose";
import enrollmentService from "../services/enrollmentService";

export const enrollCourse = async (req: Request, res: Response) => {
	try {
		const {courseId} = req.body;
		const enrollment = await enrollmentService.enrollCourse(
			courseId,
			req.user?._id as Types.ObjectId,
		);
		return res
			.status(201)
			.json({success: true, data: enrollment, message: "Enrollment created"});
	} catch (error: any) {
		return res
			.status(error.statusCode || 500)
			.json({success: false, message: error.message || "Server Error"});
	}
};

export const getMyEnrollments = async (req: Request, res: Response) => {
	try {
		const enrollments = await enrollmentService.getMyEnrollments(
			req.user?._id as Types.ObjectId,
		);
		return res.status(200).json({success: true, data: enrollments});
	} catch (error: any) {
		return res
			.status(error.statusCode || 500)
			.json({success: false, message: error.message || "Server Error"});
	}
};

export const getEnrollmentDetails = async (req: Request, res: Response) => {
	try {
		const {enrollmentId} = req.params;
		const enrollment = await enrollmentService.getEnrollmentDetails(
			enrollmentId as string | Types.ObjectId,
			req.user?._id as Types.ObjectId,
		);
		return res.status(200).json({success: true, data: enrollment});
	} catch (error: any) {
		return res
			.status(error.statusCode || 500)
			.json({success: false, message: error.message || "Server Error"});
	}
};

export const updateLessonProgress = async (req: Request, res: Response) => {
	try {
		const {lessonProgressId} = req.params;
		const {watchDuration} = req.body;
		const progress = await enrollmentService.updateLessonProgress(
			lessonProgressId as string | Types.ObjectId,
			watchDuration,
			req.user?._id as Types.ObjectId,
		);
		return res.status(200).json({success: true, data: progress});
	} catch (error: any) {
		return res
			.status(error.statusCode || 500)
			.json({success: false, message: error.message || "Server Error"});
	}
};

export const getCourseProgress = async (req: Request, res: Response) => {
	try {
		const {enrollmentId} = req.params;
		const progress = await enrollmentService.getCourseProgress(
			enrollmentId as string | Types.ObjectId,
			req.user?._id as Types.ObjectId,
		);
		return res.status(200).json({success: true, data: progress});
	} catch (error: any) {
		return res
			.status(error.statusCode || 500)
			.json({success: false, message: error.message || "Server Error"});
	}
};

export const checkEnrollment = async (req: Request, res: Response) => {
	try {
		const {courseId} = req.params;
		const enrollment = await enrollmentService.checkEnrollment(
			courseId as string | Types.ObjectId,
			req.user?._id as Types.ObjectId,
		);
		return res.status(200).json({success: true, data: enrollment});
	} catch (error: any) {
		return res
			.status(error.statusCode || 500)
			.json({success: false, message: error.message || "Server Error"});
	}
};

export const unenrollCourse = async (req: Request, res: Response) => {
	try {
		const {enrollmentId} = req.params;
		await enrollmentService.unenrollCourse(
			enrollmentId as string | Types.ObjectId,
			req.user?._id as Types.ObjectId,
		);
		return res
			.status(200)
			.json({success: true, message: "Course unenrolled successfully"});
	} catch (error: any) {
		return res
			.status(error.statusCode || 500)
			.json({success: false, message: error.message || "Server Error"});
	}
};
