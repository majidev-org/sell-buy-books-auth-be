import express, { Express, json, NextFunction, Request, Response, urlencoded } from "express";
import router from "./routes/users-route.js";
import { config } from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import { portType } from "./types/index.js";
// import connectDB from "./configs/db.js";
config();
const app: Express = express();
const port: portType = process.env.PORT || 3001;

// Middlewares
app.use(express.json());
app.use(json());
app.use(cookieParser());
app.use(urlencoded({ extended: true }));
app.use(cors());
app.use("/auth", router);
// Connect to database and start the server
// connectDB()
// 	.then(() => {

// 	})
// 	.catch((err) => {
// 		console.error("Failed to connect to MongoDB:", err.message);
// 		process.exit(1); // Exit process if the connection fails
// 	});
// Start the server
app.listen(port, () => {
	const environment = process.env.NODE_ENV || "development";
	console.log(`Server running in ${environment} mode on http://localhost:${port}`);
});
// Error-handling middleware
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
	console.error(err.stack);
	res.status(500).json({ message: "Internal Server Error" });
});
