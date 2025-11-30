import { Injectable } from '@nestjs/common';
import { JwtStrategy } from '../strategies/jwt.strategy';
import { LocalStrategy } from '../strategies/local.strategy';

@Injectable()
export class AuthStrategyFactory {
  constructor(
    private readonly jwtStrategy: JwtStrategy,
    private readonly localStrategy: LocalStrategy,
  ) {}

  create(strategy: 'local'): LocalStrategy;
  create(strategy: 'jwt'): JwtStrategy;
  create(strategy: 'local' | 'jwt') {
    const map = {
      local: this.localStrategy,
      jwt: this.jwtStrategy,
    };

    return map[strategy];
  }
}
