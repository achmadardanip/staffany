import * as shiftRepository from "../database/default/repository/shiftRepository";
import * as weekRepository from "../database/default/repository/weekRepository";
import type { Shift } from "../database/default/entity/shift";
import { ICreateShift, IUpdateShift, IShiftFilter } from "../shared/interfaces";
import { ApiError } from "../shared/functions/error";

// Helper function to validate shift duration
function validateShiftDuration(
  startTime: string,
  endTime: string
): { valid: boolean; message?: string } {
  const [startHour, startMin] = startTime.split(":").map(Number);
  const [endHour, endMin] = endTime.split(":").map(Number);

  const startMinutes = startHour * 60 + startMin;
  const endMinutes = endHour * 60 + endMin;

  let durationMinutes: number;

  // Core rule: if end < start, shift continues to next day
  if (endMinutes < startMinutes) {
    // Next day shift
    durationMinutes = 24 * 60 - startMinutes + endMinutes;
  } else if (endMinutes > startMinutes) {
    // Same day shift
    durationMinutes = endMinutes - startMinutes;
  } else {
    // end === start: same day, zero duration
    return {
      valid: false,
      message: "Shift duration must be greater than 0 hours",
    };
  }

  // Check for 24-hour duration (1440 minutes)
  if (durationMinutes >= 1440) {
    return { valid: false, message: "Shift cannot be 24 hours or longer" };
  }

  // Check for zero or negative duration
  if (durationMinutes <= 0) {
    return {
      valid: false,
      message: "Shift duration must be greater than 0 hours",
    };
  }

  return { valid: true };
}

// Helper to check if a shift clashes with existing shifts
async function checkShiftClash(
  shift: ICreateShift,
  excludeId?: string
): Promise<Shift | null> {
  const shiftDate = new Date(shift.date);
  const nextDay = new Date(shiftDate);
  nextDay.setDate(nextDay.getDate() + 1);
  const nextDayStr = nextDay.toISOString().split("T")[0];

  const prevDay = new Date(shiftDate);
  prevDay.setDate(prevDay.getDate() - 1);
  const prevDayStr = prevDay.toISOString().split("T")[0];

  const shiftStart = shift.startTime;
  const shiftEnd = shift.endTime;

  // Check if shift spans midnight
  const spansMidnight = shiftEnd < shiftStart;

  // Normalize new shift to absolute timestamps
  const newShiftStartAt = new Date(shift.date + "T" + shiftStart);
  const newShiftEndAt = new Date(shift.date + "T" + shiftEnd);
  if (spansMidnight) {
    newShiftEndAt.setDate(newShiftEndAt.getDate() + 1);
  }

  // Get all potentially overlapping shifts
  const datesToCheck = spansMidnight
    ? [shift.date, nextDayStr, prevDayStr]
    : [shift.date, prevDayStr];

  const potentialClashes = await shiftRepository.findByDateRange(
    prevDayStr,
    nextDayStr
  );

  // Check each potential clash
  for (const existingShift of potentialClashes) {
    if (excludeId && existingShift.id === excludeId) {
      continue;
    }

    // Normalize existing shift to absolute timestamps
    const existingStartAt = new Date(
      existingShift.date + "T" + existingShift.startTime
    );
    const existingEndAt = new Date(
      existingShift.date + "T" + existingShift.endTime
    );
    if (existingShift.endTime < existingShift.startTime) {
      existingEndAt.setDate(existingEndAt.getDate() + 1);
    }

    // Check overlap using [start, end) semantics
    const overlaps =
      newShiftStartAt.getTime() < existingEndAt.getTime() &&
      existingStartAt.getTime() < newShiftEndAt.getTime();

    if (overlaps) {
      return existingShift;
    }
  }

  return null;
}

// Helper to get week that contains a date
function getWeekStartDate(date: string): string {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Monday
  const monday = new Date(d.setDate(diff));
  return monday.toISOString().split("T")[0];
}

// Helper to check if week is published
async function isWeekPublished(date: string): Promise<boolean> {
  const weekStart = getWeekStartDate(date);
  const week = await weekRepository.findOne({ startDate: weekStart });
  return week ? week.isPublished : false;
}

export const find = async (filter: IShiftFilter): Promise<Shift[]> => {
  if (filter.startDate && filter.endDate) {
    return shiftRepository.findByDateRange(filter.startDate, filter.endDate);
  }
  return shiftRepository.find();
};

export const findById = async (id: string): Promise<Shift> => {
  const shift = await shiftRepository.findById(id);
  if (!shift) {
    throw new ApiError(404, "Shift not found");
  }
  return shift;
};

export const create = async (
  payload: ICreateShift,
  ignoreClash = false
): Promise<Shift> => {
  // Validate duration
  const durationCheck = validateShiftDuration(
    payload.startTime,
    payload.endTime
  );
  if (!durationCheck.valid) {
    throw new ApiError(400, durationCheck.message!);
  }

  // Check if week is published
  const published = await isWeekPublished(payload.date);
  if (published) {
    throw new ApiError(403, "Cannot create shift in a published week");
  }

  // Check for clashes
  if (!ignoreClash) {
    const clash = await checkShiftClash(payload);
    if (clash) {
      const error = new ApiError(409, "Shift clashes with existing shift");
      (error as any).clashingShift = clash;
      throw error;
    }
  }

  // Create plain object (EntitySchema doesn't use constructors)
  const shift = {
    name: payload.name,
    date: payload.date,
    startTime: payload.startTime,
    endTime: payload.endTime,
  };

  return shiftRepository.create(shift);
};

export const updateById = async (
  id: string,
  payload: IUpdateShift,
  ignoreClash = false
): Promise<Shift> => {
  // Get existing shift
  const existingShift = await shiftRepository.findById(id);
  if (!existingShift) {
    throw new ApiError(404, "Shift not found");
  }

  // Merge update with existing shift
  const mergedShift = { ...existingShift, ...payload };

  // Validate duration using complete data
  const durationCheck = validateShiftDuration(
    mergedShift.startTime,
    mergedShift.endTime
  );
  if (!durationCheck.valid) {
    throw new ApiError(400, durationCheck.message!);
  }

  // Check if week is published
  const published = await isWeekPublished(mergedShift.date);
  if (published) {
    throw new ApiError(403, "Cannot update shift in a published week");
  }

  // Check for clashes
  if (!ignoreClash) {
    const clash = await checkShiftClash(mergedShift, id);
    if (clash) {
      const error = new ApiError(409, "Shift clashes with existing shift");
      (error as any).clashingShift = clash;
      throw error;
    }
  }

  const updated = await shiftRepository.updateById(id, payload);
  if (!updated) {
    throw new ApiError(404, "Shift not found");
  }
  return updated;
};

export const deleteById = async (id: string): Promise<void> => {
  const shift = await shiftRepository.findById(id);
  if (!shift) {
    throw new ApiError(404, "Shift not found");
  }

  // Check if week is published
  const published = await isWeekPublished(shift.date);
  if (published) {
    throw new ApiError(403, "Cannot delete shift in a published week");
  }

  await shiftRepository.deleteById(id);
};

export const checkClash = async (
  shift: ICreateShift,
  excludeId?: string
): Promise<Shift | null> => {
  return checkShiftClash(shift, excludeId);
};

// Week-related functions
export const getWeekInfo = async (startDate: string) => {
  // Validate that startDate is a Monday
  const date = new Date(startDate);
  if (date.getDay() !== 1) {
    throw new ApiError(400, "Start date must be a Monday");
  }

  // Calculate end date (Sunday)
  const endDate = new Date(date);
  endDate.setDate(endDate.getDate() + 6);
  const endDateStr = endDate.toISOString().split("T")[0];

  // Find or create week
  let week = await weekRepository.findOne({ startDate });
  if (!week) {
    week = await weekRepository.create({
      startDate,
      endDate: endDateStr,
      isPublished: false,
      publishedAt: null,
    });
  }

  return week;
};

export const publishWeek = async (startDate: string) => {
  const week = await getWeekInfo(startDate);

  if (week.isPublished) {
    throw new ApiError(400, "Week is already published");
  }

  return weekRepository.updateByStartDate(startDate, {
    isPublished: true,
    publishedAt: new Date(),
  });
};

export const isPublished = async (date: string) => {
  const weekStart = getWeekStartDate(date);
  const week = await weekRepository.findOne({ startDate: weekStart });

  return {
    isPublished: week ? week.isPublished : false,
    week: week,
  };
};
