import { Injectable } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';
import { JwtAuthStrategy } from './jwt-strategy.interface';

@Injectable()
export class JwtStrategy implements JwtAuthStrategy {
  private readonly secret = 'SUPER_SECRET_KEY';

  async validate(token: string) {
    try {
      return jwt.verify(token, this.secret);
    } catch {
      throw new Error('Token inválido o expirado');
    }
  }

  async generateToken(payload: any): Promise<string> {
    return jwt.sign(payload, this.secret, { expiresIn: '1h' });
  }
}
