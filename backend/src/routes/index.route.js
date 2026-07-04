import { Router } from "express";
import authRouter from "./auth.route.js";

const indexRoute = Router()

// ------use auth routes------
indexRoute.use('/auth', authRouter)

export default indexRoute