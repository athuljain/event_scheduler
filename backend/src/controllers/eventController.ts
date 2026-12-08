
import type { Request, Response } from "express";
import { Prisma } from "@prisma/client";
import prisma from "../config/db";

// FORMAT DATE
const formatDate = (date: Date): string => {
  return date.toISOString().slice(0, 10);
};

// FORMAT TIME
const formatTime = (time: Date): string => {
  return time.toISOString().slice(11, 19);
};

// FORMAT EVENT RESPONSE
const formatEvent = (event: Prisma.EventGetPayload<object>) => ({
  ...event,
  event_date: formatDate(event.eventDate),
  start_time: formatTime(event.startTime),
  end_time: formatTime(event.endTime),
});

// CONVERT STRING TO DATE
const toDate = (date: string): Date =>
  new Date(`${date}T00:00:00.000Z`);

// CONVERT STRING TO TIME
const toTime = (time: string): Date =>
  new Date(`1970-01-01T${time}Z`);

// CHECK EVENT OVERLAP ERROR
const isOverlapError = (error: unknown): boolean => {
  const errorMessage =
    error instanceof Error ? error.message : String(error);

  const errorCode =
    typeof error === "object" && error !== null && "code" in error
      ? error.code
      : undefined;

  return (
    errorCode === "23P01" ||
    errorCode === "P2004" ||
    errorMessage.includes("23P01") ||
    errorMessage.includes("prevent_event_overlap")
  );
};

// GET LOGGED-IN ADMIN ID
const getAdminId = (req: Request): number | null => {
  return req.admin?.id ?? null;
};

// VALIDATE GLOBAL CATEGORY
const validateCategory = async (
  categoryId: number
): Promise<boolean> => {
  const category = await prisma.category.findUnique({
    where: {
      id: categoryId,
    },
    select: {
      id: true,
    },
  });

  return Boolean(category);
};

// CREATE EVENT
const createEvent = async (req: Request, res: Response) => {
  try {
    const {
      title,
      event_date,
      start_time,
      end_time,
      description,
      venue,
      mode,
      organizer,
      category_id,
    } = req.body;

    const adminId = getAdminId(req);

    if (adminId === null) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    if (!title || !event_date || !start_time || !end_time) {
      return res.status(400).json({
        message: "Title, date, start time and end time are required",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        message: "Event image is required",
      });
    }

    if (end_time <= start_time) {
      return res.status(400).json({
        message: "End time must be after start time",
      });
    }

    if (mode && !["online", "offline"].includes(mode)) {
      return res.status(400).json({
        message: "Mode must be online or offline",
      });
    }

    // GLOBAL CATEGORY VALIDATION
    let categoryId: number | null = null;

    if (
      category_id !== undefined &&
      category_id !== null &&
      category_id !== ""
    ) {
      categoryId = Number(category_id);

      if (!Number.isInteger(categoryId) || categoryId <= 0) {
        return res.status(400).json({
          message: "Invalid category ID",
        });
      }

      const categoryExists = await validateCategory(categoryId);

      if (!categoryExists) {
        return res.status(400).json({
          message: "Selected category does not exist",
        });
      }
    }

    const image = `/uploads/${req.file.filename}`;

    const event = await prisma.event.create({
      data: {
        title,
        eventDate: toDate(event_date),
        startTime: toTime(start_time),
        endTime: toTime(end_time),
        image,
        description: description || null,
        venue: venue || null,
        mode: mode || "offline",
        organizer: organizer || null,

        // EVENT OWNERSHIP STILL BELONGS TO LOGGED-IN ADMIN
        adminId,

        // GLOBAL CATEGORY
        categoryId,
      },
      include: {
        category: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    return res.status(201).json({
      message: "Event created successfully",
      event: formatEvent(event),
    });
  } catch (error: unknown) {
    console.error("Create Event Error:", error);

    if (isOverlapError(error)) {
      return res.status(409).json({
        message: "Another event already exists in this time slot",
      });
    }

    return res.status(500).json({
      message: "Failed to create event",
    });
  }
};

// GET ALL EVENTS - PUBLIC
const getEvents = async (req: Request, res: Response) => {
  try {
    const { startDate, endDate,myEvents } = req.query;

    if (
      typeof startDate === "string" &&
      typeof endDate === "string" &&
      startDate > endDate
    ) {
      return res.status(400).json({
        message: "Start date cannot be after end date",
      });
    }

    const where: Prisma.EventWhereInput = {};

    if (
      typeof startDate === "string" ||
      typeof endDate === "string"
    ) {
      where.eventDate = {};

      if (typeof startDate === "string") {
        where.eventDate.gte = toDate(startDate);
      }

      if (typeof endDate === "string") {
        where.eventDate.lte = toDate(endDate);
      }
    }

        // Admin's own events only
    if (myEvents === "true") {
      const adminId = getAdminId(req);

      if (adminId === null) {
        return res.status(401).json({
          message: "Authentication required",
        });
      }

      where.adminId = adminId;
    }

    const events = await prisma.event.findMany({
      where,
      orderBy: [
        { eventDate: "asc" },
        { startTime: "asc" },
      ],
      include: {
        category: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    return res.status(200).json({
      count: events.length,
      events: events.map(formatEvent),
    });
  } catch (error: unknown) {
    console.error("Get Events Error:", error);

    return res.status(500).json({
      message: "Failed to fetch events",
    });
  }
};

// GET SINGLE EVENT - PUBLIC
const getEventById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid event ID",
      });
    }

    const event = await prisma.event.findUnique({
      where: { id },
      include: {
        category: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    return res.status(200).json({
      event: formatEvent(event),
    });
  } catch (error: unknown) {
    console.error("Get Event Error:", error);

    return res.status(500).json({
      message: "Failed to fetch event",
    });
  }
};

// UPDATE EVENT - OWNER ONLY
const updateEvent = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid event ID",
      });
    }

    const adminId = getAdminId(req);

    if (adminId === null) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    const oldEvent = await prisma.event.findUnique({
      where: { id },
    });

    if (!oldEvent) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    // Only the event owner can update it
    if (oldEvent.adminId !== adminId) {
      return res.status(403).json({
        message: "You are not allowed to update this event",
      });
    }

    const {
      title,
      event_date,
      start_time,
      end_time,
      description,
      venue,
      mode,
      organizer,
      category_id,
    } = req.body;

    const updatedTitle = title ?? oldEvent.title;

    const updatedDate = event_date
      ? toDate(event_date)
      : oldEvent.eventDate;

    const updatedStart = start_time
      ? toTime(start_time)
      : oldEvent.startTime;

    const updatedEnd = end_time
      ? toTime(end_time)
      : oldEvent.endTime;

    const updatedMode = mode ?? oldEvent.mode;

    if (!updatedTitle) {
      return res.status(400).json({
        message: "Title is required",
      });
    }

    if (updatedEnd.getTime() <= updatedStart.getTime()) {
      return res.status(400).json({
        message: "End time must be after start time",
      });
    }

    if (!["online", "offline"].includes(updatedMode)) {
      return res.status(400).json({
        message: "Mode must be online or offline",
      });
    }

    // GLOBAL CATEGORY VALIDATION
    let updatedCategoryId = oldEvent.categoryId;

    if (category_id !== undefined) {
      if (category_id === null || category_id === "") {
        updatedCategoryId = null;
      } else {
        const parsedCategoryId = Number(category_id);

        if (
          !Number.isInteger(parsedCategoryId) ||
          parsedCategoryId <= 0
        ) {
          return res.status(400).json({
            message: "Invalid category ID",
          });
        }

        const categoryExists = await validateCategory(
          parsedCategoryId
        );

        if (!categoryExists) {
          return res.status(400).json({
            message: "Selected category does not exist",
          });
        }

        updatedCategoryId = parsedCategoryId;
      }
    }

    const image = req.file
      ? `/uploads/${req.file.filename}`
      : oldEvent.image;

    const updatedEvent = await prisma.event.update({
      where: { id },
      data: {
        title: updatedTitle,
        eventDate: updatedDate,
        startTime: updatedStart,
        endTime: updatedEnd,
        image,

        description:
          description !== undefined
            ? description || null
            : oldEvent.description,

        venue:
          venue !== undefined
            ? venue || null
            : oldEvent.venue,

        mode: updatedMode,

        organizer:
          organizer !== undefined
            ? organizer || null
            : oldEvent.organizer,

        categoryId: updatedCategoryId,
      },
      include: {
        category: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    return res.status(200).json({
      message: "Event updated successfully",
      event: formatEvent(updatedEvent),
    });
  } catch (error: unknown) {
    console.error("Update Event Error:", error);

    if (isOverlapError(error)) {
      return res.status(409).json({
        message: "Another event already exists in this time slot",
      });
    }

    return res.status(500).json({
      message: "Failed to update event",
    });
  }
};

// DELETE EVENT - OWNER ONLY
const deleteEvent = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid event ID",
      });
    }

    const adminId = getAdminId(req);

    if (adminId === null) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    const existingEvent = await prisma.event.findUnique({
      where: { id },
    });

    if (!existingEvent) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    // Only the event owner can delete it
    if (existingEvent.adminId !== adminId) {
      return res.status(403).json({
        message: "You are not allowed to delete this event",
      });
    }

    await prisma.event.delete({
      where: { id },
    });

    return res.status(200).json({
      message: "Event deleted successfully",
    });
  } catch (error: unknown) {
    console.error("Delete Event Error:", error);

    return res.status(500).json({
      message: "Failed to delete event",
    });
  }
};

export {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent,
};
