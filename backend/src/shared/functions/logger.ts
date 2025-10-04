import * as winston from "winston";

const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console({
      format: winston.format.simple(),
    }),
  ],
});

export default function moduleLogger(moduleName: string) {
  return {
    info: (message: string) => logger.info(`[${moduleName}] ${message}`),
    error: (message: string) => logger.error(`[${moduleName}] ${message}`),
    warn: (message: string) => logger.warn(`[${moduleName}] ${message}`),
  };
}
