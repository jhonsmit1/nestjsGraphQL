import { Module } from '@nestjs/common';
import { UserResolver } from './resolvers/user.resolver';
import { CreateUserUseCase } from 'src/application/use-cases/create-user.usecase';
import { FindAllUsersUseCase } from 'src/application/use-cases/find-all-users.usecase';
import { USER_REPOSITORY } from 'src/application/ports/user-repository.port';
import { UserRepositoryAdapter } from '../persistence/user.repository';
import { LoggerModule } from '../logger/logger.module';

@Module({
  imports: [LoggerModule],
  providers: [
    UserResolver,
    CreateUserUseCase,
    FindAllUsersUseCase,
    {
      provide: USER_REPOSITORY,
      useClass: UserRepositoryAdapter,
    },
  ],
})
export class UserGraphQLModule { }
