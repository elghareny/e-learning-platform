/** @format */

import mongoose, {Schema} from "mongoose";
import {ILesson} from "../types";

const lessonSchema = new Schema<ILesson>(
	{
		section: {
			type: Schema.Types.ObjectId,
			ref: "Section",
			required: [true, "Section is required"],
		},
		title: {
			type: String,
			required: [true, "Lesson title is required"],
			trim: true,
		},
		description: {
			type: String,
			trim: true,
		},
		videoUrl: {
			type: String,
			trim: true,
		},
		duration: {
			type: Number,
			min: [0, "Duration cannot be negative"],
		},
		order: {
			type: Number,
			required: [true, "Order is required"],
			min: [1, "Order must be at least 1"],
		},
		isFree: {
			type: Boolean,
			default: false,
		},
	},
	{
		timestamps: true,
	},
);

lessonSchema.index({section: 1, order: 1});

const Lesson = mongoose.model<ILesson>("Lesson", lessonSchema);
export default Lesson;
