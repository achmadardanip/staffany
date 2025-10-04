import { Request, ResponseToolkit } from "@hapi/hapi";
import * as shiftUsecase from "../../../usecases/shiftUsecase";
import { errorHandler } from "../../../shared/functions/error";
import {
  ICreateShift,
  ISuccessResponse,
  IUpdateShift,
} from "../../../shared/interfaces";
import moduleLogger from "../../../shared/functions/logger";

const logger = moduleLogger("shiftController");

export const find = async (req: Request, h: ResponseToolkit) => {
  logger.info("Find shifts");
  try {
    const filter = req.query;
    const data = await shiftUsecase.find(filter);
    const res: ISuccessResponse = {
      statusCode: 200,
      message: "Get shift successful",
      results: data,
    };
    return h.response(res).code(200);
  } catch (error: any) {
    logger.error(error.message);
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
    return h.response(res).code(200);
  } catch (error: any) {
    logger.error(error.message);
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
  } catch (error: any) {
    logger.error(error.message);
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
    return h.response(res).code(200);
  } catch (error: any) {
    logger.error(error.message);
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
    return h.response(res).code(200);
  } catch (error: any) {
    logger.error(error.message);
    return errorHandler(h, error);
  }
};

// Week controllers
export const getWeek = async (req: Request, h: ResponseToolkit) => {
  logger.info("Get week");
  try {
    const startDate = req.params.startDate;
    const data = await shiftUsecase.getWeekInfo(startDate);
    const res: ISuccessResponse = {
      statusCode: 200,
      message: "Get week successful",
      results: data,
    };
    return h.response(res).code(200);
  } catch (error: any) {
    logger.error(error.message);
    return errorHandler(h, error);
  }
};

export const publishWeek = async (req: Request, h: ResponseToolkit) => {
  logger.info("Publish week");
  try {
    const startDate = req.params.startDate;
    const data = await shiftUsecase.publishWeek(startDate);
    const res: ISuccessResponse = {
      statusCode: 200,
      message: "Publish week successful",
      results: data,
    };
    return h.response(res).code(200);
  } catch (error: any) {
    logger.error(error.message);
    return errorHandler(h, error);
  }
};

export const checkPublished = async (req: Request, h: ResponseToolkit) => {
  logger.info("Check if week is published");
  try {
    const date = req.params.date;
    const data = await shiftUsecase.isPublished(date);
    const res: ISuccessResponse = {
      statusCode: 200,
      message: "Check published successful",
      results: data,
    };
    return h.response(res).code(200);
  } catch (error: any) {
    logger.error(error.message);
    return errorHandler(h, error);
  }
};
