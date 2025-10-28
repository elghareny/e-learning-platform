/** @format */

import {Request, Response} from "express";
import {Types} from "mongoose";
import sectionService from "../services/sectionService";
import {IUser} from "../types";

export const createSection = async (req: Request, res: Response) => {
	try {
		const {courseId, title, description, order} = req.body;
		const section = await sectionService.createSection(
			{title, description, order},
			courseId,
			req.user?._id as Types.ObjectId,
		);
		return res
			.status(201)
			.json({success: true, data: section, message: "Section created"});
	} catch (error: any) {
		return res
			.status(error.statusCode || 500)
			.json({success: false, message: error.message || "Server Error"});
	}
};

export const getSections = async (req: Request, res: Response) => {
	try {
		const {courseId} = req.query;
		const sections = await sectionService.getSections(
			courseId as string | Types.ObjectId,
		);
		return res.status(200).json({success: true, data: sections});
	} catch (error: any) {
		return res
			.status(error.statusCode || 500)
			.json({success: false, message: error.message || "Server Error"});
	}
};

export const getSectionById = async (req: Request, res: Response) => {
	try {
		const {id} = req.params;
		const section = await sectionService.getSectionById(
			id as string | Types.ObjectId,
		);
		return res.status(200).json({success: true, data: section});
	} catch (error: any) {
		return res
			.status(error.statusCode || 500)
			.json({success: false, message: error.message || "Server Error"});
	}
};

export const updateSection = async (req: Request, res: Response) => {
	try {
		const {id} = req.params;
		const {title, description, order} = req.body;
		const section = await sectionService.updateSection(
			id as string | Types.ObjectId,
			{title, description, order},
			req.user?._id as Types.ObjectId,
		);
		return res
			.status(200)
			.json({success: true, data: section, message: "Section updated"});
	} catch (error: any) {
		return res
			.status(error.statusCode || 500)
			.json({success: false, message: error.message || "Server Error"});
	}
};

export const deleteSection = async (req: Request, res: Response) => {
	try {
		const {id} = req.params;
		const section = await sectionService.deleteSection(
			id as string | Types.ObjectId,
			req.user?._id as Types.ObjectId,
		);
		return res
			.status(200)
			.json({success: true, data: section, message: "Section deleted"});
	} catch (error: any) {
		return res
			.status(error.statusCode || 500)
			.json({success: false, message: error.message || "Server Error"});
	}
};
