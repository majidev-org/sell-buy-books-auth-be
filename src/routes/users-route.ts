import { Router } from "express";
import * as userController from "../controllers/users.controller.js";
const router = Router();

router.post("/login", userController.login);
router.post("/logout", userController.logout);
router.post("/verify", userController.verifyToken);
router.post("/refresh", userController.refreshToken);
router.head("/health", (req, res) => {
	console.log(req.method, req.url);
	res.sendStatus(200);
});
export default router;
