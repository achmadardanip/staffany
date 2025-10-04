import { ResponseToolkit } from "@hapi/hapi";
import { HttpError } from "../classes/HttpError";
import { IErrorResponse } from "../interfaces";

export class ApiError extends HttpError {
  constructor(statusCode: number, message: string) {
    super(statusCode, message);
    this.name = "ApiError";
  }
}

export const errorHandler = (h: ResponseToolkit, error: any): any => {
  let statusCode = 500;
  let message = "Internal Server Error";

  if (error instanceof ApiError || error instanceof HttpError) {
    statusCode = error.statusCode;
    message = error.message;
  } else if (error.message) {
    message = error.message;
  }

  const response: IErrorResponse = {
    statusCode,
    message,
    error: process.env.NODE_ENV === "development" ? error.stack : undefined,
  };

  return h.response(response).code(statusCode);
};
