import { AppError } from './app-error';

export class ExceptionMapper {
  static map(error: any) {
    if (error instanceof AppError) {
      return {
        error: true,
        message: error.message,
        description: error.description,
        statusCode: error.statusCode,
        code: error.code,
      };
    }

    return {
      error: true,
      message: 'Internal server error',
      description: 'Error interno del servidor',
      statusCode: 500,
      code: 'INTERNAL_SERVER_ERROR',
    };
  }
}
