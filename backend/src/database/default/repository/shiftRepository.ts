import { getConnection } from "../../index";
import type { Shift } from "../entity/shift";
import ShiftEntity from "../entity/shift";
import moduleLogger from "../../../shared/functions/logger";

const logger = moduleLogger("shiftRepository");

export const find = async (where?: any): Promise<Shift[]> => {
  logger.info("Find");
  const dataSource = await getConnection();
  const repository = dataSource.getRepository(ShiftEntity);
  if (where) {
    return await repository.find({ where });
  }
  return await repository.find();
};

export const findById = async (id: string): Promise<Shift | null> => {
  logger.info("Find by id");
  const dataSource = await getConnection();
  const repository = dataSource.getRepository(ShiftEntity);
  return await repository.findOne({ where: { id } as any });
};

export const findOne = async (where: any): Promise<Shift | null> => {
  logger.info("Find one");
  const dataSource = await getConnection();
  const repository = dataSource.getRepository(ShiftEntity);
  return await repository.findOne({ where });
};

export const create = async (payload: Partial<Shift>): Promise<Shift> => {
  logger.info("Create");
  const dataSource = await getConnection();
  const repository = dataSource.getRepository(ShiftEntity);
  const newShift = await repository.save(payload as any);
  return newShift;
};

export const updateById = async (
  id: string,
  payload: Partial<Shift>
): Promise<Shift | null> => {
  logger.info("Update by id");
  const dataSource = await getConnection();
  const repository = dataSource.getRepository(ShiftEntity);
  await repository.update(id, payload as any);
  return findById(id);
};

export const deleteById = async (id: string | string[]): Promise<void> => {
  logger.info("Delete by id");
  const dataSource = await getConnection();
  const repository = dataSource.getRepository(ShiftEntity);
  await repository.delete(id);
};

export const findByDateRange = async (
  startDate: string,
  endDate: string
): Promise<Shift[]> => {
  logger.info("Find by date range");
  const dataSource = await getConnection();
  const repository = dataSource.getRepository(ShiftEntity);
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
