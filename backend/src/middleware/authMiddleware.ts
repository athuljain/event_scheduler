
import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import prisma from "../config/db";

interface JwtPayload {
  id: number;
  email: string;
}

const protect = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;
    // console.log("Authorization Header:", req.headers.authorization);

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      res.status(401).json({
        message: "Not authorized. No token provided.",
      });
      return;
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      res.status(401).json({
        message: "Not authorized. No token provided.",
      });
      return;
    }

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      throw new Error("JWT_SECRET is not configured");
    }

    const decoded = jwt.verify(token, jwtSecret);

    if (typeof decoded === "string" || !("id" in decoded)) {
      res.status(401).json({
        message: "Invalid token payload",
      });
      return;
    }

    const admin = await prisma.admin.findUnique({
      where: {
        id: Number(decoded.id),
      },
      select: {
        id: true,
        email: true,
      },
    });

    if (!admin) {
      res.status(401).json({
        message: "Admin not found",
      });
      return;
    }

    req.admin = admin;

    next();
  } catch (error: unknown) {
    console.error(
      "Authentication Error:",
      error instanceof Error ? error.message : error
    );

    res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

export { protect };
