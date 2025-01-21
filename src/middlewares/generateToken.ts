import { config } from "dotenv";
import jwt from "jsonwebtoken";
config();
const JWT_SECRET = process.env.JWT_SECRET || "default_secret_key";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1h";
const REFRESH_SECRET = process.env.REFRESH_SECRET || "default_refresh_secret_key";
const REFRESH_SECRET_EXPIRES_IN = process.env.REFRESH_SECRET_EXPIRES_IN || "1d";

async function generateToken(email: string, password: string, secret_key: string, expiry: string): Promise<string> {
	try {
		// Generate JWT token
		const token = jwt.sign(
			{
				email: email,
				password: password
			},
			secret_key,
			{ expiresIn: expiry }
		);
		return token;
	} catch (error) {
		throw error;
	}
}
async function generateAccessToken(email: string, password: string): Promise<string> {
	return generateToken(email, password, JWT_SECRET, JWT_EXPIRES_IN);
}
function generateRefreshToken(email: string, password: string): Promise<string> {
	return generateToken(email, password, REFRESH_SECRET, REFRESH_SECRET_EXPIRES_IN);
}
export { generateAccessToken, generateRefreshToken };
