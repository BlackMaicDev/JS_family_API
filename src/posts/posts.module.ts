// src/posts/posts.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PostsService } from './posts.service';
import { PostsController } from './posts.controller';
import { CategoryEntity } from 'src/entities/categories/category.entity';
import { TagEntity } from 'src/entities/tags/tag.entity';
import { UserEntity } from 'src/entities/user.entity/user.entity';
import { PostEntity } from 'src/entities/posts/post.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([PostEntity, CategoryEntity, TagEntity, UserEntity]),
  ],
  controllers: [PostsController],
  providers: [PostsService],
  exports: [PostsService],
})
export class PostsModule {}