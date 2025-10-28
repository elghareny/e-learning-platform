/** @format */

import mongoose, {Schema} from "mongoose";
import {ELevel, ICourse} from "../types";

const courseSchema = new Schema<ICourse>(
	{
		title: {
			type: String,
			required: [true, "Course title is required"],
			trim: true,
			maxlength: [100, "Title cannot exceed 100 characters"],
		},
		description: {
			type: String,
			required: [true, "Course description is required"],
			maxlength: [2000, "Description cannot exceed 2000 characters"],
		},
		thumbnail: {
			type: String,
			default: null,
		},
		price: {
			type: Number,
			default: 0,
			min: [0, "Price cannot be negative"],
		},
		level: {
			type: String,
			enum: Object.values(ELevel),
			default: ELevel.BEGINNER,
		},
		category: {
			type: String,
			required: [true, "Category is required"],
			trim: true,
		},
		isPublished: {
			type: Boolean,
			default: false,
		},
		instructor: {
			type: Schema.Types.ObjectId,
			ref: "User",
			required: [true, "Instructor is required"],
		},
	},
	{
		timestamps: true,
		toJSON: {virtuals: true},
		toObject: {virtuals: true},
	},
);

courseSchema.index({instructor: 1});
courseSchema.index({category: 1});
courseSchema.index({isPublished: 1});
courseSchema.index({title: "text", description: "text"});

const Course = mongoose.model<ICourse>("Course", courseSchema);
export default Course;
