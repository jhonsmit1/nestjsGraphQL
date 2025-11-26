export const LOGGER_PORT = 'LOGGER_PORT';

export interface LoggerPort {
  log(message: string): void;
  warn(message: string): void;
  error(message: string, trace?: string): void;
}
