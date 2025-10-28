/** @format */

import mongoose, {Schema} from "mongoose";
import {ILessonProgress} from "../types/index.js";

const lessonProgressSchema = new Schema<ILessonProgress>(
	{
		enrollment: {
			type: Schema.Types.ObjectId,
			ref: "Enrollment",
			required: [true, "Enrollment is required"],
		},
		lesson: {
			type: Schema.Types.ObjectId,
			ref: "Lesson",
			required: [true, "Lesson is required"],
		},
		isCompleted: {
			type: Boolean,
			default: false,
		},
		lastWatchedAt: {
			type: Date,
			default: Date.now,
		},
		watchDuration: {
			type: Number, // بالثواني
			default: 0,
			min: [0, "Watch duration cannot be negative"],
		},
	},
	{
		timestamps: true,
	},
);

// Unique constraint - درس واحد لـ enrollment واحد
lessonProgressSchema.index({enrollment: 1, lesson: 1}, {unique: true});

// Indexes
lessonProgressSchema.index({enrollment: 1});
lessonProgressSchema.index({lesson: 1});

const LessonProgress = mongoose.model<ILessonProgress>(
	"LessonProgress",
	lessonProgressSchema,
);
export default LessonProgress;
