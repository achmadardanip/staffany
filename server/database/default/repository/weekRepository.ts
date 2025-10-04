import AppDataSource from "../../index";
import Week from "../entity/week";
import moduleLogger from "../../../shared/functions/logger";

const logger = moduleLogger("weekRepository");

export const find = async (where?: any): Promise<Week[]> => {
  logger.info("Find");
  const repository = AppDataSource.getRepository(Week);
  if (where) {
    return await repository.find({ where });
  }
  return await repository.find();
};

export const findById = async (id: string): Promise<Week | null> => {
  logger.info("Find by id");
  const repository = AppDataSource.getRepository(Week);
  return await repository.findOne({ where: { id } });
};

export const findByStartDate = async (startDate: string): Promise<Week | null> => {
  logger.info("Find by start date");
  const repository = AppDataSource.getRepository(Week);
  return await repository.findOne({ where: { startDate } });
};

export const create = async (payload: Partial<Week>): Promise<Week> => {
  logger.info("Create");
  const repository = AppDataSource.getRepository(Week);
  const newWeek = await repository.save(payload);
  return newWeek;
};

export const updateById = async (
  id: string,
  payload: Partial<Week>
): Promise<Week | null> => {
  logger.info("Update by id");
  const repository = AppDataSource.getRepository(Week);
  await repository.update(id, payload);
  return findById(id);
};

export const updateByStartDate = async (
  startDate: string,
  payload: Partial<Week>
): Promise<Week | null> => {
  logger.info("Update by start date");
  const repository = AppDataSource.getRepository(Week);
  await repository.update({ startDate }, payload);
  return findByStartDate(startDate);
};
