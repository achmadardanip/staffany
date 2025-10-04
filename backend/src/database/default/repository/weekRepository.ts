import { getConnection } from "../../index";
import type { Week } from "../entity/week";
import WeekEntity from "../entity/week";
import moduleLogger from "../../../shared/functions/logger";

const logger = moduleLogger("weekRepository");

export const find = async (where?: any): Promise<Week[]> => {
  logger.info("Find");
  const dataSource = await getConnection();
  const repository = dataSource.getRepository(WeekEntity);
  if (where) {
    return await repository.find({ where });
  }
  return await repository.find();
};

export const findOne = async (where: any): Promise<Week | null> => {
  logger.info("Find one");
  const dataSource = await getConnection();
  const repository = dataSource.getRepository(WeekEntity);
  return await repository.findOne({ where });
};

export const create = async (payload: Partial<Week>): Promise<Week> => {
  logger.info("Create");
  const dataSource = await getConnection();
  const repository = dataSource.getRepository(WeekEntity);
  const newWeek = await repository.save(payload as any);
  return newWeek;
};

export const updateByStartDate = async (
  startDate: string,
  payload: Partial<Week>
): Promise<Week | null> => {
  logger.info("Update by start date");
  const dataSource = await getConnection();
  const repository = dataSource.getRepository(WeekEntity);
  await repository.update({ startDate } as any, payload as any);
  return findOne({ startDate });
};
