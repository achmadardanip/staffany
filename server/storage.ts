import { 
  type User, 
  type InsertUser,
  type Shift,
  type InsertShift,
  type Week,
  type InsertWeek,
  shifts,
  weeks,
  users
} from "@shared/schema";
import { db } from "./db";
import { eq, and, gte, lte, or, ne } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Shift methods
  getShift(id: string): Promise<Shift | undefined>;
  getShiftsByWeek(startDate: string, endDate: string): Promise<Shift[]>;
  createShift(shift: InsertShift, ignoreClash?: boolean): Promise<{ shift: Shift; clashingShift?: Shift }>;
  updateShift(id: string, shift: Partial<InsertShift>, ignoreClash?: boolean): Promise<{ shift: Shift; clashingShift?: Shift }>;
  deleteShift(id: string): Promise<void>;
  checkShiftClash(shift: InsertShift, excludeId?: string): Promise<Shift | null>;
  
  // Week methods
  getWeek(startDate: string): Promise<Week | undefined>;
  createWeek(week: InsertWeek): Promise<Week>;
  publishWeek(startDate: string): Promise<Week>;
  isWeekPublished(date: string): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  // Shift methods
  async getShift(id: string): Promise<Shift | undefined> {
    const [shift] = await db.select().from(shifts).where(eq(shifts.id, id));
    return shift || undefined;
  }

  async getShiftsByWeek(startDate: string, endDate: string): Promise<Shift[]> {
    return await db
      .select()
      .from(shifts)
      .where(
        and(
          gte(shifts.date, startDate),
          lte(shifts.date, endDate)
        )
      )
      .orderBy(shifts.date, shifts.startTime);
  }

  async checkShiftClash(shift: InsertShift, excludeId?: string): Promise<Shift | null> {
    const shiftDate = new Date(shift.date);
    const nextDay = new Date(shiftDate);
    nextDay.setDate(nextDay.getDate() + 1);
    const nextDayStr = nextDay.toISOString().split('T')[0];
    
    const prevDay = new Date(shiftDate);
    prevDay.setDate(prevDay.getDate() - 1);
    const prevDayStr = prevDay.toISOString().split('T')[0];
    
    const shiftStart = shift.startTime;
    const shiftEnd = shift.endTime;
    
    // Check if shift spans midnight
    const spansMidnight = shiftEnd < shiftStart;
    
    // We need to normalize shifts to absolute timestamps to check overlaps
    // For the new shift:
    const newShiftStartAt = new Date(shift.date + 'T' + shiftStart);
    const newShiftEndAt = new Date(shift.date + 'T' + shiftEnd);
    if (spansMidnight) {
      newShiftEndAt.setDate(newShiftEndAt.getDate() + 1);
    }
    
    // Get all potentially overlapping shifts (same day, next day if spans midnight, prev day)
    const datesToCheck = spansMidnight
      ? [shift.date, nextDayStr, prevDayStr]
      : [shift.date, prevDayStr];
    
    const potentialClashes = await db
      .select()
      .from(shifts)
      .where(
        and(
          or(...datesToCheck.map(d => eq(shifts.date, d))),
          excludeId ? ne(shifts.id, excludeId) : undefined
        )
      );
    
    // Check each potential clash
    for (const existingShift of potentialClashes) {
      // Normalize existing shift to absolute timestamps
      const existingStartAt = new Date(existingShift.date + 'T' + existingShift.startTime);
      const existingEndAt = new Date(existingShift.date + 'T' + existingShift.endTime);
      if (existingShift.endTime < existingShift.startTime) {
        // Existing shift spans midnight
        existingEndAt.setDate(existingEndAt.getDate() + 1);
      }
      
      // Check overlap using [start, end) semantics
      // Two shifts clash if: A.start < B.end AND B.start < A.end
      // If A.end == B.start, it's NOT a clash (boundary case)
      const overlaps = 
        newShiftStartAt.getTime() < existingEndAt.getTime() && 
        existingStartAt.getTime() < newShiftEndAt.getTime();
      
      if (overlaps) {
        return existingShift;
      }
    }
    
    return null;
  }

  async createShift(shift: InsertShift, ignoreClash = false): Promise<{ shift: Shift; clashingShift?: Shift }> {
    // Check if the week is published
    const isPublished = await this.isWeekPublished(shift.date);
    if (isPublished) {
      const error = new Error("Cannot create shift in a published week");
      (error as any).statusCode = 403;
      throw error;
    }

    // Validate end time doesn't go past next day 20:00
    const shiftStart = shift.startTime;
    const shiftEnd = shift.endTime;
    
    if (shiftEnd < shiftStart) {
      // Shift spans midnight
      if (shiftEnd >= "20:00:00") {
        throw new Error("Shift end time cannot go past 19:59 on the next day");
      }
    }

    // Check for clashes
    let clashingShift: Shift | undefined;
    if (!ignoreClash) {
      const clash = await this.checkShiftClash(shift);
      if (clash) {
        clashingShift = clash;
        throw new Error("Shift clashes with existing shift");
      }
    }

    const [newShift] = await db
      .insert(shifts)
      .values(shift)
      .returning();

    return { shift: newShift, clashingShift };
  }

  async updateShift(id: string, shift: Partial<InsertShift>, ignoreClash = false): Promise<{ shift: Shift; clashingShift?: Shift }> {
    const existingShift = await this.getShift(id);
    if (!existingShift) {
      const error = new Error("Shift not found");
      (error as any).statusCode = 404;
      throw error;
    }

    // Check if the week is published
    const checkDate = shift.date || existingShift.date;
    const isPublished = await this.isWeekPublished(checkDate);
    if (isPublished) {
      const error = new Error("Cannot edit shift in a published week");
      (error as any).statusCode = 403;
      throw error;
    }

    const updatedShift = { ...existingShift, ...shift };

    // Validate end time doesn't go past next day 20:00
    if (updatedShift.endTime < updatedShift.startTime) {
      if (updatedShift.endTime >= "20:00:00") {
        throw new Error("Shift end time cannot go past 19:59 on the next day");
      }
    }

    // Check for clashes
    let clashingShift: Shift | undefined;
    if (!ignoreClash) {
      const clash = await this.checkShiftClash(updatedShift, id);
      if (clash) {
        clashingShift = clash;
        throw new Error("Shift clashes with existing shift");
      }
    }

    const [updated] = await db
      .update(shifts)
      .set({
        ...shift,
        updatedAt: new Date()
      })
      .where(eq(shifts.id, id))
      .returning();

    return { shift: updated, clashingShift };
  }

  async deleteShift(id: string): Promise<void> {
    const shift = await this.getShift(id);
    if (!shift) {
      const error = new Error("Shift not found");
      (error as any).statusCode = 404;
      throw error;
    }

    // Check if the week is published
    const isPublished = await this.isWeekPublished(shift.date);
    if (isPublished) {
      const error = new Error("Cannot delete shift in a published week");
      (error as any).statusCode = 403;
      throw error;
    }

    await db.delete(shifts).where(eq(shifts.id, id));
  }

  // Week methods
  async getWeek(startDate: string): Promise<Week | undefined> {
    const [week] = await db.select().from(weeks).where(eq(weeks.startDate, startDate));
    return week || undefined;
  }

  async createWeek(week: InsertWeek): Promise<Week> {
    const [newWeek] = await db
      .insert(weeks)
      .values(week)
      .returning();
    return newWeek;
  }

  async publishWeek(startDate: string): Promise<Week> {
    let week = await this.getWeek(startDate);
    
    if (!week) {
      // Create week if it doesn't exist
      const endDate = new Date(startDate);
      endDate.setDate(endDate.getDate() + 6);
      
      week = await this.createWeek({
        startDate,
        endDate: endDate.toISOString().split('T')[0],
        isPublished: true,
        publishedAt: new Date()
      });
    } else {
      [week] = await db
        .update(weeks)
        .set({
          isPublished: true,
          publishedAt: new Date()
        })
        .where(eq(weeks.startDate, startDate))
        .returning();
    }

    return week;
  }

  async isWeekPublished(date: string): Promise<boolean> {
    const dateObj = new Date(date);
    const dayOfWeek = dateObj.getDay();
    const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    
    const monday = new Date(dateObj);
    monday.setDate(monday.getDate() + mondayOffset);
    
    const weekStartDate = monday.toISOString().split('T')[0];
    const week = await this.getWeek(weekStartDate);
    
    return week?.isPublished || false;
  }
}

export const storage = new DatabaseStorage();
