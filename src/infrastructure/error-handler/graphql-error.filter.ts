import { Catch, ArgumentsHost, ExceptionFilter } from '@nestjs/common';
import { GqlArgumentsHost } from '@nestjs/graphql';
import { ExceptionMapper } from 'src/application/exceptions/exception-mapper';
import { GraphQLLoggerService } from '../logger/logger.service';
import { GraphQLError } from 'graphql';

@Catch()
export class GraphQLErrorFilter implements ExceptionFilter {
  constructor(private readonly logger: GraphQLLoggerService) {}

  catch(exception: any, host: ArgumentsHost) {
    const gqlHost = GqlArgumentsHost.create(host);

    // Logs
    this.logger.logError(exception.message, exception.stack);

    // Map error
    const mapped = ExceptionMapper.map(exception);

    throw new GraphQLError(mapped.message, {
      extensions: {
        code: mapped.code,
        statusCode: mapped.statusCode,
        customError: mapped,
      },
    });
  }
}
