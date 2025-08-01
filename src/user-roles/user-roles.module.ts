import { Module } from '@nestjs/common';
import { UserRolesService } from './user-roles.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserRoleEntity } from 'src/entities/user-role.entity/user-role.entity'; // Adjust the import path as necessary

@Module({
  providers: [UserRolesService],
  exports: [UserRolesService],
  imports: [TypeOrmModule.forFeature([UserRoleEntity])] // Add your entities here if needed,
})
export class UserRolesModule {}
