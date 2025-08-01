import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CategoryEntity } from 'src/entities/categories/category.entity';
import { PostEntity } from 'src/entities/posts/post.entity';
import { TagEntity } from 'src/entities/tags/tag.entity';
import { PostDto, UpdatePostDto } from './dto/post.dto';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(PostEntity)
    private postsRepository: Repository<PostEntity>,
    @InjectRepository(CategoryEntity)
    private categoriesRepository: Repository<CategoryEntity>,
    @InjectRepository(TagEntity)
    private tagsRepository: Repository<TagEntity>,
  ) {}

  async create(postDto: PostDto): Promise<PostEntity> {
    const { categoryIds, tagIds, ...postData } = postDto;

    const categories = await this.categoriesRepository.findByIds(categoryIds);
    const tags = tagIds ? await this.tagsRepository.findByIds(tagIds) : [];

    if (categories.length !== categoryIds.length) {
      throw new NotFoundException(`Some categories not found`);
    }

    const post = this.postsRepository.create({
      ...postData,
      categories,
      tags,
    });

    return this.postsRepository.save(post);
  }

  async findAll(): Promise<PostEntity[]> {
    return this.postsRepository.find({
      relations: ['user', 'categories', 'tags'],
    });
  }

  async findOne(id: string): Promise<PostEntity> {
    const post = await this.postsRepository.findOne({
      where: { id },
      relations: ['user', 'categories', 'tags'],
    });

    if (!post) {
      throw new NotFoundException(`Post with ID ${id} not found.`);
    }
    return post;
  }

  async update(id: string, updatePostDto: UpdatePostDto): Promise<PostEntity> {
    const post = await this.findOne(id);

    // Update fields from DTO
    Object.assign(post, updatePostDto);

    // Handle category and tag updates
    if (updatePostDto.categoryIds) {
      post.categories = await this.categoriesRepository.findByIds(
        updatePostDto.categoryIds,
      );
    }
    if (updatePostDto.tagIds) {
      post.tags = await this.tagsRepository.findByIds(updatePostDto.tagIds);
    }

    return this.postsRepository.save(post);
  }

  async remove(id: string): Promise<void> {
    const result = await this.postsRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Post with ID ${id} not found.`);
    }
  }
}
