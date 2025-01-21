import { generateAccessToken, generateRefreshToken } from "../middlewares/generateToken.js";
import { UserType, Secrets } from "../types/index.js";
import bcrypt from "bcrypt";

import { REFRESH_TOKENS } from "../utils/refresh-tokens-list.js";

const BASE_URL = process.env.USER_SERVICE_URL || "http://localhost:3009";

async function isServiceRunning(url: string): Promise<boolean> {
	try {
		const response = await fetch(url, { method: "HEAD" }); // Use HEAD for minimal data transfer
		return response.ok; // Returns true if the response status is 2xx or 3xx
	} catch (error) {
		return false;
	}
}
async function validateUser(userInput: UserType): Promise<Secrets> {
	try {
		const { email, password } = userInput;

		const available = await isServiceRunning(`${BASE_URL}/users`);
		if (!available) throw new Error("Service is not running");
		// Fetch user data from the user service
		const response = await fetch(`${BASE_URL}/users/${email}`);
		if (!response.ok) {
			throw new Error(`User service returned ${response.status}: ${response.statusText}`);
		}

		const userData = await response.json();
		if (!Array.isArray(userData) || userData.length === 0) {
			throw new Error("Invalid email or password");
		}

		const user = userData[0];
		const isPasswordValid = await bcrypt.compare(password, user.password);
		if (!isPasswordValid) {
			throw new Error("Login failed: Incorrect email or password");
		}

		// Generate tokens
		const refreshToken: string = await generateRefreshToken(email, password);
		REFRESH_TOKENS.add(refreshToken);

		const jwtToken: string = await generateAccessToken(email, password);

		return { jwtToken, refreshToken } as Secrets;
	} catch (error) {
		// console.error(error);
		throw new Error(error instanceof Error ? error.message : "An unknown error occurred during user validation");
	}
}

export { validateUser };
