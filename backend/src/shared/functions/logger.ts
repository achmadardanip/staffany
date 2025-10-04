import * as winston from "winston";

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      ),
    }),
  ],
});

const moduleLogger = (moduleName: string) => {
  return {
    info: (message: string, ...meta: any[]) => {
      logger.info(`[${moduleName}] ${message}`, ...meta);
    },
    error: (message: string, ...meta: any[]) => {
      logger.error(`[${moduleName}] ${message}`, ...meta);
    },
    warn: (message: string, ...meta: any[]) => {
      logger.warn(`[${moduleName}] ${message}`, ...meta);
    },
    debug: (message: string, ...meta: any[]) => {
      logger.debug(`[${moduleName}] ${message}`, ...meta);
    },
  };
};

export default moduleLogger;
