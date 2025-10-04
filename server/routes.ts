import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertShiftSchema } from "@shared/schema";
import { z } from "zod";
import { fromZodError } from "zod-validation-error";

// Helper function to validate shift duration
function validateShiftDuration(startTime: string, endTime: string): { valid: boolean; message?: string } {
  const [startHour, startMin, startSec] = startTime.split(':').map(Number);
  const [endHour, endMin, endSec] = endTime.split(':').map(Number);
  
  const startMinutes = startHour * 60 + startMin + (startSec || 0) / 60;
  const endMinutes = endHour * 60 + endMin + (endSec || 0) / 60;
  
  let durationMinutes: number;
  
  // Core rule: if end < start, shift continues to next day
  if (endMinutes < startMinutes) {
    // Next day shift
    durationMinutes = (24 * 60 - startMinutes) + endMinutes;
  } else if (endMinutes > startMinutes) {
    // Same day shift
    durationMinutes = endMinutes - startMinutes;
  } else {
    // end === start: same day, zero duration
    return { valid: false, message: "Shift duration must be greater than 0 hours" };
  }
  
  // Check for 24-hour duration (1440 minutes)
  if (durationMinutes >= 1440) {
    return { valid: false, message: "Shift cannot be 24 hours or longer" };
  }
  
  // Check for zero or negative duration (should be caught above, but safety check)
  if (durationMinutes <= 0) {
    return { valid: false, message: "Shift duration must be greater than 0 hours" };
  }
  
  return { valid: true };
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Shift routes
  app.get("/api/shifts", async (req, res) => {
    try {
      const { startDate, endDate } = req.query;
      
      if (!startDate || !endDate) {
        return res.status(400).json({ message: "startDate and endDate are required" });
      }

      const shifts = await storage.getShiftsByWeek(startDate as string, endDate as string);
      res.json(shifts);
    } catch (error) {
      res.status(500).json({ message: error instanceof Error ? error.message : "Internal server error" });
    }
  });

  app.post("/api/shifts", async (req, res) => {
    try {
      const { ignoreClash } = req.query;
      const validation = insertShiftSchema.safeParse(req.body);
      
      if (!validation.success) {
        return res.status(400).json({ 
          message: fromZodError(validation.error).toString()
        });
      }

      // Validate shift duration
      const durationCheck = validateShiftDuration(validation.data.startTime, validation.data.endTime);
      if (!durationCheck.valid) {
        return res.status(400).json({ message: durationCheck.message });
      }

      const result = await storage.createShift(validation.data, ignoreClash === 'true');
      res.status(201).json(result);
    } catch (error) {
      if (error instanceof Error) {
        const statusCode = (error as any).statusCode;
        
        if (error.message === "Shift clashes with existing shift") {
          // Get the clashing shift details
          const clashingShift = await storage.checkShiftClash(req.body);
          return res.status(409).json({ 
            message: error.message,
            clashingShift: clashingShift
          });
        }
        
        if (statusCode) {
          return res.status(statusCode).json({ message: error.message });
        }
      }
      
      res.status(500).json({ message: error instanceof Error ? error.message : "Internal server error" });
    }
  });

  app.put("/api/shifts/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const { ignoreClash } = req.query;
      const validation = insertShiftSchema.partial().safeParse(req.body);
      
      if (!validation.success) {
        return res.status(400).json({ 
          message: fromZodError(validation.error).toString()
        });
      }

      // Get existing shift to validate complete duration
      const existingShift = await storage.getShift(id);
      if (!existingShift) {
        return res.status(404).json({ message: "Shift not found" });
      }

      // Merge update with existing shift
      const mergedShift = { ...existingShift, ...validation.data };

      // Validate shift duration using complete data
      const durationCheck = validateShiftDuration(mergedShift.startTime, mergedShift.endTime);
      if (!durationCheck.valid) {
        return res.status(400).json({ message: durationCheck.message });
      }

      const result = await storage.updateShift(id, validation.data, ignoreClash === 'true');
      res.json(result);
    } catch (error) {
      if (error instanceof Error) {
        const statusCode = (error as any).statusCode;
        
        if (error.message === "Shift clashes with existing shift") {
          // Get the clashing shift details
          const existingShift = await storage.getShift(req.params.id);
          if (existingShift) {
            const updatedShift = { ...existingShift, ...req.body };
            const clashingShift = await storage.checkShiftClash(updatedShift, req.params.id);
            return res.status(409).json({ 
              message: error.message,
              clashingShift: clashingShift
            });
          }
        }
        
        if (statusCode) {
          return res.status(statusCode).json({ message: error.message });
        }
      }
      
      res.status(500).json({ message: error instanceof Error ? error.message : "Internal server error" });
    }
  });

  app.delete("/api/shifts/:id", async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deleteShift(id);
      res.status(204).send();
    } catch (error) {
      if (error instanceof Error) {
        const statusCode = (error as any).statusCode;
        if (statusCode) {
          return res.status(statusCode).json({ message: error.message });
        }
      }
      res.status(500).json({ message: error instanceof Error ? error.message : "Internal server error" });
    }
  });

  // Week routes
  app.get("/api/weeks/:startDate", async (req, res) => {
    try {
      const { startDate } = req.params;
      const week = await storage.getWeek(startDate);
      
      if (!week) {
        return res.status(404).json({ message: "Week not found" });
      }
      
      res.json(week);
    } catch (error) {
      res.status(500).json({ message: error instanceof Error ? error.message : "Internal server error" });
    }
  });

  app.post("/api/weeks/:startDate/publish", async (req, res) => {
    try {
      const { startDate } = req.params;
      
      // Check if there are any shifts in this week
      const endDate = new Date(startDate);
      endDate.setDate(endDate.getDate() + 6);
      const shifts = await storage.getShiftsByWeek(startDate, endDate.toISOString().split('T')[0]);
      
      if (shifts.length === 0) {
        return res.status(400).json({ message: "Cannot publish week with no shifts" });
      }

      const week = await storage.publishWeek(startDate);
      res.json(week);
    } catch (error) {
      res.status(500).json({ message: error instanceof Error ? error.message : "Internal server error" });
    }
  });

  app.get("/api/weeks/:date/published", async (req, res) => {
    try {
      const { date } = req.params;
      const isPublished = await storage.isWeekPublished(date);
      res.json({ isPublished });
    } catch (error) {
      res.status(500).json({ message: error instanceof Error ? error.message : "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
