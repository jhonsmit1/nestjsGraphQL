import { Module } from '@nestjs/common';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { LOGGER_PORT } from 'src/application/ports/logger.port';
import { WinstonLoggerAdapter } from './winston-logger.adapter';
import { GraphQLLoggerService } from './logger.service';
import { GraphQLLoggingInterceptor } from './logging.interceptor';

@Module({
  providers: [
    { provide: LOGGER_PORT, useClass: WinstonLoggerAdapter },

    GraphQLLoggerService,

    { provide: APP_INTERCEPTOR, useClass: GraphQLLoggingInterceptor },
  ],
  exports: [
    LOGGER_PORT,
    GraphQLLoggerService,
  ],
})
export class LoggerModule {}
