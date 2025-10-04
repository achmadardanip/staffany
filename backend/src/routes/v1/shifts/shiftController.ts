import { Request, ResponseToolkit } from "@hapi/hapi";
import * as shiftUsecase from "../../../usecases/shiftUsecase";
import * as weekUsecase from "../../../usecases/weekUsecase";
import { errorHandler, ApiError } from "../../../shared/functions/error";
import {
  ICreateShift,
  ISuccessResponse,
  IUpdateShift,
  IShiftFilter,
} from "../../../shared/interfaces";
import moduleLogger from "../../../shared/functions/logger";

const logger = moduleLogger("shiftController");

export const find = async (req: Request, h: ResponseToolkit) => {
  logger.info("Find shifts");
  try {
    const filter = req.query as IShiftFilter;
    const data = await shiftUsecase.find(filter);
    const res: ISuccessResponse = {
      statusCode: 200,
      message: "Get shifts successful",
      results: data,
    };
    return res;
  } catch (error) {
    logger.error((error as Error).message);
    return errorHandler(h, error);
  }
};

export const findById = async (req: Request, h: ResponseToolkit) => {
  logger.info("Find shift by id");
  try {
    const id = req.params.id;
    const data = await shiftUsecase.findById(id);
    const res: ISuccessResponse = {
      statusCode: 200,
      message: "Get shift successful",
      results: data,
    };
    return res;
  } catch (error) {
    logger.error((error as Error).message);
    return errorHandler(h, error);
  }
};

export const create = async (req: Request, h: ResponseToolkit) => {
  logger.info("Create shift");
  try {
    const body = req.payload as ICreateShift;
    const ignoreClash = req.query.ignoreClash === "true";
    const data = await shiftUsecase.create(body, ignoreClash);
    const res: ISuccessResponse = {
      statusCode: 201,
      message: "Create shift successful",
      results: data,
    };
    return h.response(res).code(201);
  } catch (error) {
    logger.error((error as Error).message);
    
    // Handle clash error specially
    if ((error as ApiError).statusCode === 409) {
      const clashingShift = (error as any).clashingShift;
      return h
        .response({
          statusCode: 409,
          message: (error as Error).message,
          clashingShift,
        })
        .code(409);
    }
    
    return errorHandler(h, error);
  }
};

export const updateById = async (req: Request, h: ResponseToolkit) => {
  logger.info("Update shift by id");
  try {
    const id = req.params.id;
    const body = req.payload as IUpdateShift;
    const ignoreClash = req.query.ignoreClash === "true";

    const data = await shiftUsecase.updateById(id, body, ignoreClash);
    const res: ISuccessResponse = {
      statusCode: 200,
      message: "Update shift successful",
      results: data,
    };
    return res;
  } catch (error) {
    logger.error((error as Error).message);
    
    // Handle clash error specially
    if ((error as ApiError).statusCode === 409) {
      const clashingShift = (error as any).clashingShift;
      return h
        .response({
          statusCode: 409,
          message: (error as Error).message,
          clashingShift,
        })
        .code(409);
    }
    
    return errorHandler(h, error);
  }
};

export const deleteById = async (req: Request, h: ResponseToolkit) => {
  logger.info("Delete shift by id");
  try {
    const id = req.params.id;
    await shiftUsecase.deleteById(id);
    const res: ISuccessResponse = {
      statusCode: 200,
      message: "Delete shift successful",
      results: null,
    };
    return res;
  } catch (error) {
    logger.error((error as Error).message);
    return errorHandler(h, error);
  }
};

export const getWeek = async (req: Request, h: ResponseToolkit) => {
  logger.info("Get week");
  try {
    const startDate = req.params.startDate;
    const data = await weekUsecase.getWeek(startDate);
    const res: ISuccessResponse = {
      statusCode: 200,
      message: "Get week successful",
      results: data,
    };
    return res;
  } catch (error) {
    logger.error((error as Error).message);
    return errorHandler(h, error);
  }
};

export const publishWeek = async (req: Request, h: ResponseToolkit) => {
  logger.info("Publish week");
  try {
    const startDate = req.params.startDate;
    const data = await weekUsecase.publishWeek(startDate);
    const res: ISuccessResponse = {
      statusCode: 200,
      message: "Week published successfully",
      results: data,
    };
    return res;
  } catch (error) {
    logger.error((error as Error).message);
    return errorHandler(h, error);
  }
};

export const checkWeekPublished = async (req: Request, h: ResponseToolkit) => {
  logger.info("Check week published");
  try {
    const date = req.params.date;
    const isPublished = await weekUsecase.isWeekPublished(date);
    const res: ISuccessResponse = {
      statusCode: 200,
      message: "Check successful",
      results: { isPublished },
    };
    return res;
  } catch (error) {
    logger.error((error as Error).message);
    return errorHandler(h, error);
  }
};
