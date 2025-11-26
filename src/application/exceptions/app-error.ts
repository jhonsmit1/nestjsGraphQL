export class AppError extends Error {
  public readonly statusCode: number;
  public readonly description: string;
  public readonly code: string;

  constructor(description: string, statusCode = 400, code = 'APP_ERROR') {
    super(description);
    this.description = description;
    this.statusCode = statusCode;
    this.code = code;
  }
}
