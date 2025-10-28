/** @format */

import {NextFunction, Request, Response} from "express";
import User from "../models/User";
import {ERole, IUser} from "../types";
import {verifyToken} from "../utils/jwt";

declare global {
	namespace Express {
		interface Request {
			user?: IUser;
		}
	}
}

export const protect = async (
	req: Request,
	res: Response,
	next: NextFunction,
) => {
	try {
		let token: string | undefined;
		if (req.cookies.token) {
			token = req.cookies.token;
		} else if (
			req.headers.authorization &&
			req.headers.authorization.startsWith("Bearer")
		) {
			token = req.headers.authorization.split(" ")[1];
		}
		if (!token) {
			return res.status(401).json({
				success: false,
				message: "Not authorized to access this route",
			});
		}

		try {
			const decoded = verifyToken(token);
			const user = await User.findById(decoded.userId).select("-password ");
			if (!user) {
				return res.status(404).json({
					success: false,
					message: "User not found",
				});
			}
			req.user = user;
			next();
		} catch (error) {
			return res.status(401).json({
				success: false,
				message: "Not authorized, token failed",
			});
		}
	} catch (error) {
		return res.status(500).json({
			success: false,
			message: "Server error",
		});
	}
};

export const authorize = (...roles: ERole[]) => {
	return (req: Request, res: Response, next: NextFunction) => {
		if (!req.user) {
			return res.status(401).json({
				success: false,
				message: "Not authorized",
			});
		}
		if (!roles.includes(req.user.role)) {
			return res.status(403).json({
				success: false,
				message: `User role ${req.user.role} is not authorized to access this route`,
			});
		}

		next();
	};
};
