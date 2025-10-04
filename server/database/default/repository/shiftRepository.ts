import AppDataSource from "../../index.js";
import type { Shift } from "../entity/shift.js";
import ShiftEntity from "../entity/shift.js";
import moduleLogger from "../../../shared/functions/logger.js";

const logger = moduleLogger("shiftRepository");

export const find = async (where?: any): Promise<Shift[]> => {
  logger.info("Find");
  const repository = AppDataSource.getRepository(ShiftEntity);
  if (where) {
    return await repository.find({ where });
  }
  return await repository.find();
};

export const findById = async (id: string): Promise<Shift | null> => {
  logger.info("Find by id");
  const repository = AppDataSource.getRepository(ShiftEntity);
  return await repository.findOne({ where: { id } });
};

export const findOne = async (where: any): Promise<Shift | null> => {
  logger.info("Find one");
  const repository = AppDataSource.getRepository(ShiftEntity);
  return await repository.findOne({ where });
};

export const create = async (payload: Shift): Promise<Shift> => {
  logger.info("Create");
  const repository = AppDataSource.getRepository(ShiftEntity);
  const newShift = await repository.save(payload);
  return newShift;
};

export const updateById = async (
  id: string,
  payload: Partial<Shift>
): Promise<Shift | null> => {
  logger.info("Update by id");
  const repository = AppDataSource.getRepository(ShiftEntity);
  await repository.update(id, payload);
  return findById(id);
};

export const deleteById = async (id: string | string[]): Promise<void> => {
  logger.info("Delete by id");
  const repository = AppDataSource.getRepository(ShiftEntity);
  await repository.delete(id);
};

export const findByDateRange = async (
  startDate: string,
  endDate: string
): Promise<Shift[]> => {
  logger.info("Find by date range");
  const repository = AppDataSource.getRepository(ShiftEntity);
  return await repository
    .createQueryBuilder("shift")
    .where("shift.date >= :startDate AND shift.date <= :endDate", {
      startDate,
      endDate,
    })
    .orderBy("shift.date", "ASC")
    .addOrderBy("shift.startTime", "ASC")
    .getMany();
};
