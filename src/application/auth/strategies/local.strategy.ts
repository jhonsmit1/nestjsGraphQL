import { Injectable } from '@nestjs/common';
import { LocalAuthStrategy } from './local-strategy.interface';

@Injectable()
export class LocalStrategy implements LocalAuthStrategy {
  async validate(email: string, password: string) {
    if (email !== 'admin@test.com' || password !== '123456') {
      throw new Error('Credenciales inválidas');
    }

    return { id: 1, email };
  }
}
