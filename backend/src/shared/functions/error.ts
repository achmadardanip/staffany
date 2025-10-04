import { ResponseToolkit } from "@hapi/hapi";

export class ApiError extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number = 500) {
    super(message);
    this.statusCode = statusCode;
    this.name = "ApiError";
  }
}

export const errorHandler = (h: ResponseToolkit, error: any) => {
  const statusCode = error.statusCode || 500;
  return h
    .response({
      statusCode,
      message: error.message || "Internal Server Error",
    })
    .code(statusCode);
};
