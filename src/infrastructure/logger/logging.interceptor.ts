import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable, map } from 'rxjs';
import { GraphQLLoggerService } from './logger.service';


@Injectable()
export class GraphQLLoggingInterceptor implements NestInterceptor {
  constructor(private readonly logger: GraphQLLoggerService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const start = Date.now();
    this.logger.logRequest(context);

    return next.handle().pipe(
      map((response) => {
        const time = Date.now() - start;
        this.logger.logResponse(context, response, time);
        return response;
      }),
    );
  }
}
