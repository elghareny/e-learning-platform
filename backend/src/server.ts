/** @format */

import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import express, {Application, NextFunction, Request, Response} from "express";
import connectDB from "./config/db";
import authRoutes from "./routes/authRoutes";
import courseContentRoutes from "./routes/courseContentRoutes";
import courseRoutes from "./routes/courseRoutes";
import enrollmentRoutes from "./routes/enrollmentRoutes";

dotenv.config();

connectDB();

const app: Application = express();

app.use(
	cors({
		origin: process.env.FRONTEND_URL,
		credentials: true,
	}),
);

app.use(express.json());

app.use(express.urlencoded({extended: true}));

app.use(cookieParser());

app.get("/", (req: Request, res: Response) => {
	res.json({
		success: true,
		message: "Server is running",
	});
});

app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api", courseContentRoutes);
app.use("/api/enrollments", enrollmentRoutes);

interface ICustomError extends Error {
	statusCode?: number;
}

app.use(
	(err: ICustomError, req: Request, res: Response, next: NextFunction) => {
		res.status(err.statusCode || 500).json({
			success: false,
			message: err.message || "Server Error",
		});
	},
);

app.use((req: Request, res: Response) => {
	res.status(404).json({
		success: false,
		message: "Route not found",
	});
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
	console.log(
		`Server running in ${process.env.NODE_ENV} mode on port ${PORT} with http://localhost:${PORT}`,
	);
});
