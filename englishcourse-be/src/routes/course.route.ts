import { Router } from "express";
import { getMyCourses } from "../controllers/course.controller";
import { authMiddleware } from "../middlewares/auth";

const router = Router();

router.get("/my", authMiddleware, getMyCourses);

export default router;
