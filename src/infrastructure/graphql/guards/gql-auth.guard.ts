import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { AuthStrategyFactory } from 'src/application/auth/factories/auth-strategy.factory';
import { GqlExecutionContext } from '@nestjs/graphql';
import { AppError } from 'src/application/exceptions/app-error';

@Injectable()
export class GqlAuthGuard implements CanActivate {
  constructor(private readonly authFactory: AuthStrategyFactory) {}

  async canActivate(context: ExecutionContext) {
    const ctx = GqlExecutionContext.create(context);
    const req = ctx.getContext().req;

    const header = req.headers.authorization;
    if (!header) throw new AppError('Token no enviado', 401, 'TOKEN_MISSING');
    
    const token = header.replace('Bearer ', '');

    const jwtStrategy = this.authFactory.create('jwt');

    try {
      const user = await jwtStrategy.validate(token);
      req.user = user;
      return true;
    } catch (e) {
      throw new AppError('Token inválido o expirado', 401, 'TOKEN_INVALID');
    }
  }
}
