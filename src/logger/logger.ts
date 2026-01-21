import { patch } from "axios";
import path from "node:path";
import winston from "winston";

export function createLogger(
    logFile: string,
    level: string = "info"
) {
    const fileFormat = winston.format.combine(
        winston.format.timestamp(),
        winston.format.errors({ stack: true }),
        winston.format.printf(({ timestamp, level, message, stack }) =>
            stack
                ? `${timestamp} | ${level.toUpperCase()} | ${message}\n${stack}`
                : `${timestamp} | ${level.toUpperCase()} | ${message}`
        )
    );

    return winston.createLogger({
        level,
        transports: [
            new winston.transports.File({
                filename: path.join(process.cwd(), logFile) || "app.log",
                format: fileFormat,
                maxsize: 5 * 1024 * 1024,
                maxFiles: 5
            }),

            new winston.transports.Console({
                level: "warn",
                format: winston.format.simple()
            })
        ]
    });
}
