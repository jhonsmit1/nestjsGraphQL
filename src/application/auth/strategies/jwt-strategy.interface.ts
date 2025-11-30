import { AuthStrategy } from './auth-strategy.interface';

export interface JwtAuthStrategy extends AuthStrategy {
  generateToken(payload: any): Promise<string>;
}
