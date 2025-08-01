import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserRoleEntity } from 'src/entities/user-role.entity/user-role.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UserRolesService {
    constructor(
        @InjectRepository(UserRoleEntity)
        private userRoleRepository: Repository<UserRoleEntity>,
    ) {}

    async assignRoleToUser(userId: string, roleId: string): Promise<UserRoleEntity> {
        const userRole = this.userRoleRepository.create({ user_id: userId, role_id: roleId });

        return this.userRoleRepository.save(userRole);
    }
}


