import { Resolver, Mutation, Args, Query } from '@nestjs/graphql';
import { AuthStrategyFactory } from 'src/application/auth/factories/auth-strategy.factory';
import { UseGuards } from '@nestjs/common';
import { GqlAuthGuard } from '../guards/gql-auth.guard';

@Resolver()
export class AuthResolver {
  constructor(private readonly strategyFactory: AuthStrategyFactory) {}

  @Mutation(() => String)
  async login(
    @Args('email') email: string,
    @Args('password') password: string,
  ) {
    const local = this.strategyFactory.create('local');
    const user = await local.validate(email, password);

    const jwt = this.strategyFactory.create('jwt');
    return jwt.generateToken({ sub: user.id, email: user.email });
  }

  @Query(() => String)
  @UseGuards(GqlAuthGuard)
  async me() {
    return `Token válido. Usuario autenticado.`;
  }
}
