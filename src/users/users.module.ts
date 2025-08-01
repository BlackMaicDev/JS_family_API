import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from 'src/entities/user.entity/user.entity';

@Module({
  providers: [UsersService],
  exports: [UsersService], // Export the service so it can be used in other modules
  imports: [TypeOrmModule.forFeature([UserEntity])], // Import other modules if needed
})
export class UsersModule {}
