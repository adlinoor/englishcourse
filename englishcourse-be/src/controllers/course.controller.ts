import { Response } from "express";
import { AuthRequest } from "../middlewares/auth";
import prisma from "../lib/prisma";

export const getMyCourses = async (req: AuthRequest, res: Response) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: {
        courses: {
          include: { course: true },
        },
      },
    });

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(
      user.courses.map(
        (uc: { course: { id: string; name: string } }) => uc.course
      )
    );
  } catch {
    res.status(500).json({ error: "Failed to fetch courses" });
  }
};
