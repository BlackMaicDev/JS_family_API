// src/comments/dto/comment.dto.ts
import { IsUUID, IsNotEmpty, IsString, IsOptional, IsEmail, IsIn } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';

export class CreateCommentDto {
  @IsUUID()
  @IsNotEmpty()
  postId: string;

  @IsString()
  @IsNotEmpty()
  content: string;

  // สำหรับผู้แสดงความเห็นที่เป็น User
  @IsUUID()
  @IsOptional()
  userId?: string;

  // สำหรับผู้แสดงความเห็นแบบ Guest
  @IsString()
  @IsOptional()
  authorName?: string;

  @IsEmail()
  @IsOptional()
  authorEmail?: string;

  @IsUUID()
  @IsOptional()
  parentCommentId?: string;
}

export class UpdateCommentDto extends PartialType(CreateCommentDto) {
  @IsIn(['pending', 'approved', 'spam'])
  @IsOptional()
  status?: 'pending' | 'approved' | 'spam';
}