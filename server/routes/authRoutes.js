import { Router } from "express"
import { login, logout, me, register } from "../controllers/authController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const authRouter = Router();

authRouter.post('/register', register)
authRouter.post('/register', login)
authRouter.post('/register', logout)
authRouter.get('/register', authMiddleware, me)

export default authRouter