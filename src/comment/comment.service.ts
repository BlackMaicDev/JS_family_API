import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CommentEntity } from 'src/entities/comment.entity/comment.entity';
import { PostEntity } from 'src/entities/posts/post.entity';
import { Repository, IsNull } from 'typeorm';
import { CreateCommentDto, UpdateCommentDto } from './dto/comment.dto';

@Injectable()
export class CommentService {
    constructor(
    @InjectRepository(CommentEntity)
    private commentsRepository: Repository<CommentEntity>,
    @InjectRepository(PostEntity)
    private postsRepository: Repository<PostEntity>,
  ) {}

  async create(createCommentDto: CreateCommentDto): Promise<CommentEntity> {
    const { postId, parentCommentId, ...commentData } = createCommentDto;

    const post = await this.postsRepository.findOne({ where: { id: postId } });
    if (!post) {
      throw new NotFoundException(`Post with ID ${postId} not found.`);
    }
    
    if (parentCommentId) {
      const parentComment = await this.commentsRepository.findOne({ where: { id: parentCommentId, postId: postId } });
      if (!parentComment) {
        throw new NotFoundException(`Parent comment with ID ${parentCommentId} not found in this post.`);
      }
    }

    const newComment = this.commentsRepository.create({
      ...commentData,
      post,
      parentCommentId,
    });
    
    return this.commentsRepository.save(newComment);
  }

  async findCommentsByPostId(postId: string): Promise<CommentEntity[]> {
    const comments = await this.commentsRepository.find({
      where: { postId: postId, parentCommentId: require('typeorm').IsNull() }, // ดึงเฉพาะ top-level comments
      relations: ['user', 'replies', 'replies.user', 'replies.replies'], // Eager load replies
      order: { createdAt: 'ASC' },
    });
    return comments;
  }

  async findOne(id: string): Promise<CommentEntity> {
    const comment = await this.commentsRepository.findOne({
      where: { id },
      relations: ['post', 'user', 'replies', 'parentComment'],
    });
    if (!comment) {
      throw new NotFoundException(`Comment with ID ${id} not found.`);
    }
    return comment;
  }

  async update(id: string, updateCommentDto: UpdateCommentDto): Promise<CommentEntity> {
    const comment = await this.findOne(id);
    Object.assign(comment, updateCommentDto);
    return this.commentsRepository.save(comment);
  }

  async remove(id: string): Promise<void> {
    const result = await this.commentsRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Comment with ID ${id} not found.`);
    }
  }
}
