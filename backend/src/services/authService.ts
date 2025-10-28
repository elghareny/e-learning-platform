/** @format */

import User from "../models/User";
import {ERole, IUser} from "../types";
import {BadRequestError, UnauthorizedError} from "../utils/errors";

interface IRegisterInput {
	name: string;
	email: string;
	password: string;
	role: ERole;
}

interface ILoginInput {
	email: string;
	password: string;
}

class AuthService {
	async register(data: IRegisterInput): Promise<IUser> {
		const {name, email, password, role} = data;

		const existingUser = await User.findOne({email});
		if (existingUser) {
			throw new BadRequestError("User already exists with this email");
		}

		const user = await User.create({name, email, password, role});

		return user;
	}

	async login(data: ILoginInput): Promise<IUser> {
		const {email, password} = data;
		if (!email || !password) {
			throw new BadRequestError("Email and password are required");
		}

		const user = await User.findOne({email}).select("+password");

		if (!user) {
			throw new UnauthorizedError("Invalid credentials");
		}

		const isPasswordMatch = await user.comparePassword(password);

		if (!isPasswordMatch) {
			throw new UnauthorizedError("Invalid credentials");
		}

		return user;
	}

	async getUserById(userId: string): Promise<IUser> {
		const user = await User.findById(userId);
		if (!user) {
			throw new BadRequestError("User not found");
		}
		return user;
	}

	async updateUser(userId: string, data: Partial<IUser>): Promise<IUser> {
		const user = await User.findOneAndUpdate({_id: userId}, data, {
			new: true,
			runValidators: true,
		});
		if (!user) {
			throw new BadRequestError("User not found");
		}
		return user;
	}

	async deleteUser(userId: string) {
		await User.findByIdAndDelete(userId);
	}
}

export default new AuthService();
