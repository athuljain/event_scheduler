
import type { Request, Response } from "express";
import { Prisma } from "@prisma/client";
import prisma from "../config/db";

// GET ALL CATEGORIES - PUBLIC
const getCategories = async (_req: Request, res: Response) => {
  try {
    const categories = await prisma.category.findMany({
      orderBy: {
        name: "asc",
      },
    });

    return res.status(200).json({
      count: categories.length,
      categories,
    });
  } catch (error: unknown) {
    console.error("Get Categories Error:", error);

    return res.status(500).json({
      message: "Failed to fetch categories",
    });
  }
};

// CREATE CATEGORY - ADMIN ONLY
const createCategory = async (req: Request, res: Response) => {
  try {
    const adminId = req.admin?.id;

    if (!adminId) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    const { name, description } = req.body;

    if (!name || typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        message: "Category name is required",
      });
    }

    const categoryName = name.trim();

    // Prevent duplicate names, ignoring uppercase/lowercase differences
    const existingCategory = await prisma.category.findFirst({
      where: {
        name: {
          equals: categoryName,
          mode: "insensitive",
        },
      },
    });

    if (existingCategory) {
      return res.status(409).json({
        message: "This category already exists",
      });
    }

    const category = await prisma.category.create({
      data: {
        name: categoryName,
        description:
          typeof description === "string" && description.trim()
            ? description.trim()
            : null,
      },
    });

    return res.status(201).json({
      message: "Category created successfully",
      category,
    });
  } catch (error: unknown) {
    console.error("Create Category Error:", error);

    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return res.status(409).json({
        message: "This category already exists",
      });
    }

    return res.status(500).json({
      message: "Failed to create category",
    });
  }
};

export {
  getCategories,
  createCategory,
};
