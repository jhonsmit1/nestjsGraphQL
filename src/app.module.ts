import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GQLAppModule } from './infrastructure/graphql/modules/graphql.module';
import { UserGraphQLModule } from './infrastructure/graphql/user-graphql.module';
import { LoggerModule } from './infrastructure/logger/logger.module';
import { ErrorModule } from './infrastructure/error-handler/error.module';
import { AuthGraphQLModule } from './infrastructure/graphql/auth-graphql.module';

@Module({
  imports: [LoggerModule, GQLAppModule, UserGraphQLModule, ErrorModule, AuthGraphQLModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
