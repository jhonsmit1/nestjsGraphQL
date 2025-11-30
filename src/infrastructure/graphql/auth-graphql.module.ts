import { Module } from '@nestjs/common';
import { AuthResolver } from './resolvers/auth.resolver';
import { AuthStrategyFactory } from 'src/application/auth/factories/auth-strategy.factory';
import { JwtStrategy } from 'src/application/auth/strategies/jwt.strategy';
import { LocalStrategy } from 'src/application/auth/strategies/local.strategy';

@Module({
  providers: [
    AuthResolver,
    AuthStrategyFactory,
    JwtStrategy,
    LocalStrategy,
  ],
})
export class AuthGraphQLModule {}
