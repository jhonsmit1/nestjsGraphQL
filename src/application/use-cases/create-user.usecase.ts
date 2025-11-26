import { Inject, Injectable } from '@nestjs/common';
import { USER_REPOSITORY, UserRepositoryPort } from '../ports/user-repository.port';
import { CreateUserInput } from 'src/infrastructure/graphql/inputs/create-user.input';
import { User } from 'src/domain/user.entity';

@Injectable()
export class CreateUserUseCase {
    constructor(
        @Inject(USER_REPOSITORY)
        private readonly userRepository: UserRepositoryPort

    ) { }

    async execute(input: CreateUserInput) {
        const user = User.create(input);
        await this.userRepository.save(user);
        return user;
    }
}

