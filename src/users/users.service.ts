import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from 'src/entities/user.entity/user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto'; // Assuming you have a DTO for creating users


@Injectable()
export class UsersService {
    constructor( @InjectRepository(UserEntity)
        private userRepository: Repository<UserEntity>) {}

        async findOneByUsername(username: string): Promise<UserEntity | null> {
            return this.userRepository.findOne({
                where: { username },
            });
        }
        async findOneByEmail(email: string): Promise<UserEntity | null> {
            return this.userRepository.findOne({
                where: { email },
            });
        }
        async createUser(createUserDto: CreateUserDto): Promise<UserEntity> {
            const newUser = this.userRepository.create(createUserDto)
            return this.userRepository.save(newUser);
        }

        //Add Method (get User Role)
        async getUserRoles(userId: string): Promise<UserEntity | null> {
            return this.userRepository
                .findOne({
                    where: { id: userId },
                    relations: ['UserRoles.role'],
                });
        }

        async getUserAll(): Promise<UserEntity[]> {
            return this.userRepository.find({
                // relations: ['UserRoles.role'],
                });
        }
    }