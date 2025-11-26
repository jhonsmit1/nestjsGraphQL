import { Injectable, Inject } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';
import { LoggerPort, LOGGER_PORT } from 'src/application/ports/logger.port';
import { Highlight, Colors } from './ansi-colors';

@Injectable()
export class GraphQLLoggerService {
    constructor(
        @Inject(LOGGER_PORT)
        private readonly logger: LoggerPort,
    ) { }

    logRequest(context: any) {
        const gqlCtx = GqlExecutionContext.create(context);
        const req = gqlCtx.getContext().req;

        const headers = req.headers ?? {};
        const vars = req.body?.variables ?? {};
        const rawQuery = req.body?.query?.replace(/\s+/g, ' ') ?? '';

        const message = `${Highlight.gqlReq} ${Colors.bold}${gqlCtx.getInfo().fieldName}${Colors.reset} | ` + `${Highlight.header} ${JSON.stringify(headers)} | ` + `${Highlight.variables} ${JSON.stringify(vars)} | ` + `${Highlight.query} ${rawQuery}`;

        this.logger.log(message);
    }

    logResponse(context: any, response: any, time: number) {
        const gqlCtx = GqlExecutionContext.create(context);

        const message = `${Highlight.gqlRes} ${Colors.bold}${gqlCtx.getInfo().fieldName}${Colors.reset} | ` + `${Highlight.response} ${JSON.stringify(response)} | ` + `${Colors.green}${time}ms${Colors.reset}`;

        this.logger.log(message);
    }

    logError(message: string, trace?: string) {
        this.logger.error(
            `${Colors.red}[GQL ERROR]${Colors.reset} ${message}`, trace);
    }

}
