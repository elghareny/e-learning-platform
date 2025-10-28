/** @format */

import {Response} from "express";
import jwt from "jsonwebtoken";
import {Types} from "mongoose";
import {IUser} from "../types";
interface JWTPayload {
	userId: string | Types.ObjectId;
}

export const generateToken = (userId: string | Types.ObjectId): string => {
	return jwt.sign({userId}, process.env.JWT_SECRET as string, {
		expiresIn: "1d",
	});
};

export const verifyToken = (token: string): JWTPayload => {
	return jwt.verify(token, process.env.JWT_SECRET as string) as JWTPayload;
};

export const sendTokenResponse = (
	res: Response,
	statusCode: number,
	token: string,
	user: IUser,
) => {
	const cookieOptions = {
		expires: new Date(
			Date.now() +
				parseInt(process.env.JWT_COOKIE_EXPIRE || "1") * 24 * 60 * 60 * 1000,
		),
		httpOnly: true,
		secure: process.env.NODE_ENV === "production",
		sameSite: "lax" as const,
	};

	res
		.status(statusCode)
		.cookie("token", token, cookieOptions)
		.json({
			success: true,
			token,
			user: {
				_id: user._id,
				name: user.name,
				email: user.email,
				role: user.role,
				avatar: user.avatar,
				bio: user.bio,
			},
		});
};
