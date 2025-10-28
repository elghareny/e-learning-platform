/** @format */

import {Types} from "mongoose";

export enum ERole {
	STUDENT = "STUDENT",
	INSTRUCTOR = "INSTRUCTOR",
	ADMIN = "ADMIN",
}

export enum ELevel {
	BEGINNER = "BEGINNER",
	INTERMEDIATE = "INTERMEDIATE",
	ADVANCED = "ADVANCED",
}

export interface IUser {
	_id: Types.ObjectId;
	name: string;
	email: string;
	password: string;
	role: ERole;
	avatar?: string;
	bio?: string;
	createdAt: Date;
	updatedAt: Date;
	comparePassword(candidatePassword: string): Promise<boolean>;
}

export interface ICourse extends Document {
	_id: Types.ObjectId;
	title: string;
	description: string;
	thumbnail?: string;
	price: number;
	level: ELevel;
	category: string;
	isPublished: boolean;
	instructor: Types.ObjectId | IUser;
	createdAt: Date;
	updatedAt: Date;
}

export interface ISection extends Document {
	_id: Types.ObjectId;
	course: Types.ObjectId | ICourse;
	title: string;
	description?: string;
	order: number;
	createdAt: Date;
	updatedAt: Date;
}

export interface ILesson extends Document {
	_id: Types.ObjectId;
	section: Types.ObjectId | ISection;
	title: string;
	description?: string;
	videoUrl?: string;
	duration?: number;
	order: number;
	isFree: boolean;
	createdAt: Date;
	updatedAt: Date;
}

export interface IEnrollment extends Document {
	_id: Types.ObjectId;
	user: Types.ObjectId | IUser;
	course: Types.ObjectId | ICourse;
	enrolledAt: Date;
	completedAt?: Date;
	progressPercentage: number;
	createdAt: Date;
	updatedAt: Date;
}

export interface ILessonProgress extends Document {
	_id: Types.ObjectId;
	enrollment: Types.ObjectId | IEnrollment;
	lesson: Types.ObjectId | ILesson;
	isCompleted: boolean;
	lastWatchedAt: Date;
	watchDuration: number;
	createdAt: Date;
	updatedAt: Date;
}
