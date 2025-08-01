import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { RoleEntity } from 'src/entities/role.entity/role.entity';
import { Repository } from 'typeorm';

@Injectable()
export class RolesService {
    constructor(
        @InjectRepository(RoleEntity)
        private roleRepository: Repository<RoleEntity>,
    ) {}

    async findByname(name: string): Promise<RoleEntity | null> {
        return this.roleRepository.findOne({
            where: { name },
        });
    }

    async createRole(name: string, description?: string): Promise<RoleEntity> {
        const NewRole = this.roleRepository.create({ name, description });
        return this.roleRepository.save(NewRole);
    }
}
