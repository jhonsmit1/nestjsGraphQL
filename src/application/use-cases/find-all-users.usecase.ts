
// logia y reglas de negocio Orquesta toda la logica. Aqui se aplican las reglas, coordinan entidades, repositorios, validaciones de negocio.
import { Inject, Injectable } from '@nestjs/common';
import { USER_REPOSITORY, UserRepositoryPort } from '../ports/user-repository.port';
import { User } from 'src/domain/user.entity';

@Injectable()
export class FindAllUsersUseCase {
    constructor(
        @Inject(USER_REPOSITORY)
        private readonly userRepository: UserRepositoryPort
    ) { }

    async execute(): Promise<User[]> {
        return this.userRepository.findAll();
    }

}
