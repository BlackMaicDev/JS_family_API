import { Body, Controller, Delete, Get, Param, Post, Put, UsePipes, ValidationPipe } from '@nestjs/common';
import { CommentService } from './comment.service';
import { CreateCommentDto, UpdateCommentDto } from './dto/comment.dto';

@Controller('comment')
@UsePipes(new ValidationPipe())
export class CommentController {
    constructor(private readonly commentsService: CommentService) {}

  @Post()
  create(@Body() createCommentDto: CreateCommentDto) {
    return this.commentsService.create(createCommentDto);
  }
  
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.commentsService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateCommentDto: UpdateCommentDto) {
    return this.commentsService.update(id, updateCommentDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.commentsService.remove(id);
  }
}

// เพิ่ม Controller สำหรับ Post เพื่อดึง Comments ทั้งหมดของ Post
@Controller('posts/:postId/comments')
@UsePipes(new ValidationPipe())
export class PostCommentsController {
  constructor(private readonly commentsService: CommentService) {}

  @Get()
  findCommentsByPostId(@Param('postId') postId: string) {
    return this.commentsService.findCommentsByPostId(postId);
  }
}
