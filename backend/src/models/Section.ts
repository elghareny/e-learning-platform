/** @format */

import mongoose, {Schema} from "mongoose";
import {ISection} from "../types";

const sectionSchema = new Schema<ISection>(
	{
		course: {
			type: Schema.Types.ObjectId,
			ref: "Course",
			required: [true, "Course is required"],
		},
		title: {
			type: String,
			required: [true, "Section title is required"],
			trim: true,
		},
		description: {
			type: String,
			trim: true,
		},
		order: {
			type: Number,
			required: [true, "Order is required"],
			min: [1, "Order must be at least 1"],
		},
	},
	{
		timestamps: true,
	},
);

sectionSchema.index({course: 1, order: 1});

const Section = mongoose.model<ISection>("Section", sectionSchema);
export default Section;
