import { Module } from '@nestjs/common';
import { CommentController, PostCommentsController } from './comment.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CommentService } from './comment.service';
import { CommentEntity } from 'src/entities/comment.entity/comment.entity';
import { PostEntity } from 'src/entities/posts/post.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CommentEntity, PostEntity])],
  controllers: [CommentController, PostCommentsController],
  providers: [CommentService],
  exports: [CommentService],
})
export class CommentModule {}
