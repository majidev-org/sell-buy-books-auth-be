import { Request, Response } from "express";
import * as userService from "../services/users.service.js";
import jwt from "jsonwebtoken";
import { Secrets } from "../types/index.js";
import { generateAccessToken } from "../middlewares/generateToken.js";
import { REFRESH_TOKENS } from "../utils/refresh-tokens-list.js";

const SECRET_KEY = process.env.JWT_SECRET || "default_secret_key";
const REFRESH_SECRET = process.env.REFRESH_SECRET || "default_refresh_secret_key";

const isProduction = process.env.NODE_ENV === "production";

const handleError = (res: Response, error: unknown, defaultMessage: string) => {
	res.status(500).json({
		message: defaultMessage,
		error: error instanceof Error ? error.message : "Unknown error"
	});
};

async function login(req: Request, res: Response): Promise<void> {
	try {
		const { email, password } = req.body;
		if (!email || !password) {
			res.status(406).json({ message: "Validation error: password and email are required." });
			return;
		}

		const secrets: Secrets = await userService.validateUser({ password, email });
		res.cookie("refreshToken", secrets.refreshToken, { httpOnly: true, secure: isProduction });
		res.status(200).json({ token: secrets.jwtToken });
	} catch (error) {
		handleError(res, error, "Error in logging in user");
	}
}

async function verifyToken(req: Request, res: Response): Promise<void> {
	const token = req.headers.authorization?.split(" ")[1];
	if (!token) {
		res.status(401).json({ message: "Token is required" });
		return;
	}

	try {
		const decoded = jwt.verify(token, SECRET_KEY);
		res.json({ valid: true, user: decoded });
	} catch {
		res.status(403).json({ valid: false, message: "Invalid token" });
	}
}

async function refreshToken(req: Request, res: Response): Promise<void> {
	const refreshToken = req.cookies.refreshToken;
	if (!refreshToken || !REFRESH_TOKENS.has(refreshToken)) {
		res.sendStatus(401);
		return;
	}

	try {
		const user = jwt.verify(refreshToken, REFRESH_SECRET) as { email: string };
		const jwtToken: string = await generateAccessToken(user.email, ""); // Adjust based on payload
		res.status(200).json({ token: jwtToken });
	} catch (error) {
		handleError(res, error, "Error refreshing token");
	}
}

async function logout(req: Request, res: Response): Promise<void> {
	const refreshToken = req.cookies?.refreshToken;
	if (!refreshToken || !REFRESH_TOKENS.has(refreshToken)) {
		res.sendStatus(401);
		return;
	}

	try {
		REFRESH_TOKENS.delete(refreshToken);
		res.clearCookie("refreshToken");
		res.sendStatus(204);
	} catch (error) {
		handleError(res, error, "Error in logging out user");
	}
}

export { login, verifyToken, refreshToken, logout };
