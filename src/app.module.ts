import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity as User } from './entities/user.entity/user.entity';
import { RoleEntity as Role } from './entities/role.entity/role.entity';
import { UserRoleEntity as UserRole } from './entities/user-role.entity/user-role.entity';
import { RefreshTokenEntity as RefreshToken } from './entities/refresh-token.entity/refresh-token.entity';
import { RolesModule } from './roles/roles.module';
import { UserRolesModule } from './user-roles/user-roles.module';
import { RefreshTokensModule } from './refresh-tokens/refresh-tokens.module';
import { PostsService } from './posts/posts.service';
import { PostsController } from './posts/posts.controller';
import { PostsModule } from './posts/posts.module';
import { CategoryService } from './category/category.service';
import { CategoryModule } from './category/category.module';
import { TagController } from './tag/tag.controller';
import { TagModule } from './tag/tag.module';
import { CommentService } from './comment/comment.service';
import { CommentModule } from './comment/comment.module';


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // ทำให้ ConfigModule ใช้งานได้ทั่วทั้งแอปพลิเคชัน
      envFilePath: '.env', // กำหนดไฟล์ .env ที่จะใช้
    }),
    TypeOrmModule.forRootAsync({
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DATABASE_HOST'),
        port: configService.get<number>('DATABASE_PORT'),
        username: configService.get<string>('DATABASE_USERNAME'),
        password: configService.get<string>('DATABASE_PASSWORD'),
        database: configService.get<string>('DATABASE_NAME'),
        entities: [User, Role, UserRole, RefreshToken], // <--- ใส่ Entity ของเราทั้งหมด
        synchronize: true, // **ไม่ควรใช้ใน Production!** ใช้สำหรับ Sync Schema อัตโนมัติ
        logging: true, // เปิดการ Log SQL Queries
      }),
    }),
    AuthModule,
    UsersModule,
    RolesModule,
    UserRolesModule,
    RefreshTokensModule,
    PostsModule,
    CategoryModule,
    TagModule,
    CommentModule
  ],
  controllers: [AppController, PostsController, TagController],
  providers: [AppService, PostsService, CategoryService, CommentService],
})
export class AppModule {}
