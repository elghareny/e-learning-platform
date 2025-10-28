/** @format */

import {Request, Response} from "express";
import authService from "../services/authService";
import {generateToken, sendTokenResponse} from "../utils/jwt";

export const register = async (req: Request, res: Response) => {
	try {
		const {name, email, password, role} = req.body;

		const user = await authService.register({name, email, password, role});
		const token = generateToken(user._id);
		sendTokenResponse(res, 201, token, user);

		return res
			.status(201)
			.json({success: true, message: "User registered successfully"});
	} catch (error: any) {
		return res
			.status(error.statusCode || 500)
			.json({success: false, message: error.message});
	}
};

export const login = async (req: Request, res: Response) => {
	try {
		const {email, password} = req.body;
		const user = await authService.login({email, password});
		const token = generateToken(user._id);
		sendTokenResponse(res, 200, token, user);
		return res
			.status(200)
			.json({success: true, message: "User logged in successfully"});
	} catch (error: any) {
		return res
			.status(error.statusCode || 401)
			.json({success: false, message: error.message});
	}
};

export const logout = async (req: Request, res: Response) => {
	res.cookie("token", "none", {
		expires: new Date(Date.now() + 10 * 1000),
		httpOnly: true,
	});
	res
		.status(200)
		.json({success: true, message: "User logged out successfully"});
};

export const getMe = async (req: Request, res: Response) => {
	try {
		const user = await authService.getUserById(
			req.user?._id.toString() as string,
		);
		return res.status(200).json({
			success: true,
			data: {
				_id: user._id,
				name: user.name,
				email: user.email,
				role: user.role,
				avatar: user.avatar,
				bio: user.bio,
			},
		});
	} catch (error: any) {
		return res
			.status(error.statusCode || 500)
			.json({success: false, message: error.message});
	}
};

export const updateProfile = async (req: Request, res: Response) => {
	try {
		const {name, bio, avatar} = req.body;
		const user = await authService.updateUser(
			req.user?._id.toString() as string,
			{name, bio, avatar},
		);

		res.status(200).json({success: true, data: user});
	} catch (error: any) {
		res.status(500).json({success: false, message: error.message});
	}
};
