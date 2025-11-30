import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { CreateUserUseCase } from 'src/application/use-cases/create-user.usecase';
import { FindAllUsersUseCase } from 'src/application/use-cases/find-all-users.usecase';
import { UserType } from '../types/user.type';
import { CreateUserInput } from '../inputs/create-user.input';


@Resolver(() => UserType)
export class UserResolver {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly findAllUsersUseCase: FindAllUsersUseCase,
  ) { }

  @Query(() => [UserType], { nullable: true })
  async users() {

    return this.findAllUsersUseCase.execute();
  }

  @Mutation(() => UserType)
  async createUser(@Args('data') input: CreateUserInput) {
    return this.createUserUseCase.execute(input);
  }
}
