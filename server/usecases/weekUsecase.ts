import * as weekRepository from "../database/default/repository/weekRepository";
import * as shiftRepository from "../database/default/repository/shiftRepository";
import Week from "../database/default/entity/week";
import { ApiError } from "../shared/functions/error";

// Helper to get week start date from any date
function getWeekStartDate(date: string): string {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Monday
  const monday = new Date(d.setDate(diff));
  return monday.toISOString().split("T")[0];
}

// Helper to get week end date from start date
function getWeekEndDate(startDate: string): string {
  const d = new Date(startDate);
  d.setDate(d.getDate() + 6); // Sunday
  return d.toISOString().split("T")[0];
}

export const getWeek = async (startDate: string): Promise<Week> => {
  let week = await weekRepository.findByStartDate(startDate);
  
  if (!week) {
    // Create the week if it doesn't exist
    const endDate = getWeekEndDate(startDate);
    week = await weekRepository.create({
      startDate,
      endDate,
      isPublished: false,
    });
  }
  
  return week;
};

export const isWeekPublished = async (date: string): Promise<boolean> => {
  const weekStart = getWeekStartDate(date);
  const week = await weekRepository.findByStartDate(weekStart);
  return week ? week.isPublished : false;
};

export const publishWeek = async (startDate: string): Promise<Week> => {
  // Check if there are any shifts in this week
  const endDate = getWeekEndDate(startDate);
  const shifts = await shiftRepository.findByDateRange(startDate, endDate);
  
  if (shifts.length === 0) {
    throw new ApiError("Cannot publish week with no shifts", 400);
  }
  
  let week = await weekRepository.findByStartDate(startDate);
  
  if (!week) {
    // Create the week first
    week = await weekRepository.create({
      startDate,
      endDate,
      isPublished: false,
    });
  }
  
  if (week.isPublished) {
    throw new ApiError("Week is already published", 400);
  }
  
  // Publish the week
  const updatedWeek = await weekRepository.updateByStartDate(startDate, {
    isPublished: true,
    publishedAt: new Date(),
  });
  
  if (!updatedWeek) {
    throw new ApiError("Failed to publish week", 500);
  }
  
  return updatedWeek;
};
