import { Injectable } from '@nestjs/common';
import { LoggerPort } from 'src/application/ports/logger.port';
import * as winston from 'winston';

@Injectable()
export class WinstonLoggerAdapter implements LoggerPort {
  private readonly logger: winston.Logger;

  constructor() {
    this.logger = winston.createLogger({
      level: 'info',

      format: winston.format.combine(
        winston.format.colorize({ level: true }),
        winston.format.timestamp(),
        winston.format.printf(({ level, message, timestamp }) => {
          return `${timestamp} ${level}: ${message}`;
        }),
      ),

      transports: [
        new winston.transports.Console({ level: 'info' }),
        new winston.transports.File({ filename: 'logs/app.log' }),
      ],
    });
  }

  log(message: string): void {
    this.logger.info(message);
  }

  warn(message: string): void {
    this.logger.warn(message);
  }

  error(message: string, trace?: string): void {
    this.logger.error(message + (trace ? ` | trace: ${trace}` : ''));
  }
}
