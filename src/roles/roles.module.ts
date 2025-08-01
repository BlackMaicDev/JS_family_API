import { Module } from '@nestjs/common';
import { RolesService } from './roles.service';
import { RoleEntity } from 'src/entities/role.entity/role.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  providers: [RolesService],
  exports: [RolesService], // Export the RolesService so it can be used in other modules
  imports: [TypeOrmModule.forFeature([RoleEntity])], // Import TypeOrmModule with RoleEntity
})
export class RolesModule {}
