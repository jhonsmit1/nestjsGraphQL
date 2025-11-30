
// Todas las implementaciones concretas: repositorios reales, adaptadores, bases de datos, logger, JWT, etc.
import { Injectable } from '@nestjs/common';
import { UserRepositoryPort } from 'src/application/ports/user-repository.port';
import { User } from 'src/domain/user.entity';

@Injectable()
export class UserRepositoryAdapter implements UserRepositoryPort {

  private users: User[] = [];

  async save(user: User): Promise<User> {
    this.users.push(user);
    return user;
  }

  async findAll(): Promise<User[]> {
    return this.users;
  }

  async findById(id: string): Promise<User | null> {
    return this.users.find(u => u.id === id) ?? null;
  }
}
