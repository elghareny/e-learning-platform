/** @format */

import mongoose, {Schema} from "mongoose";
import {IEnrollment} from "../types/index.js";

const enrollmentSchema = new Schema<IEnrollment>(
	{
		user: {
			type: Schema.Types.ObjectId,
			ref: "User",
			required: [true, "User is required"],
		},
		course: {
			type: Schema.Types.ObjectId,
			ref: "Course",
			required: [true, "Course is required"],
		},
		enrolledAt: {
			type: Date,
			default: Date.now,
		},
		completedAt: {
			type: Date,
			default: null,
		},
		progressPercentage: {
			type: Number,
			default: 0,
			min: [0, "Progress cannot be negative"],
			max: [100, "Progress cannot exceed 100%"],
		},
	},
	{
		timestamps: true,
	},
);

// Unique constraint - user يقدر يشترك في course بس مرة واحدة
enrollmentSchema.index({user: 1, course: 1}, {unique: true});

// Indexes للبحث السريع
enrollmentSchema.index({user: 1});
enrollmentSchema.index({course: 1});

const Enrollment = mongoose.model<IEnrollment>("Enrollment", enrollmentSchema);
export default Enrollment;
