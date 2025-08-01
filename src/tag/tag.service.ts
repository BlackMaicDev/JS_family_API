import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { TagEntity } from 'src/entities/tags/tag.entity';
import { Repository } from 'typeorm';
import { CreateTagDto, UpdateTagDto } from './dto/tag.dto';

@Injectable()
export class TagService {
    constructor(
    @InjectRepository(TagEntity)
    private tagsRepository: Repository<TagEntity>,
  ) {}

  async create(createTagDto: CreateTagDto): Promise<TagEntity> {
    const existingTag = await this.tagsRepository.findOne({
      where: [{ name: createTagDto.name }, { slug: createTagDto.slug }],
    });

    if (existingTag) {
      throw new ConflictException('Tag with this name or slug already exists.');
    }

    const newTag = this.tagsRepository.create(createTagDto);
    return this.tagsRepository.save(newTag);
  }

  async findAll(): Promise<TagEntity[]> {
    return this.tagsRepository.find();
  }

  async findOne(id: string): Promise<TagEntity> {
    const tag = await this.tagsRepository.findOne({ where: { id } });
    if (!tag) {
      throw new NotFoundException(`Tag with ID ${id} not found.`);
    }
    return tag;
  }

  async update(id: string, updateTagDto: UpdateTagDto): Promise<TagEntity> {
    const tag = await this.findOne(id);
    Object.assign(tag, updateTagDto);
    return this.tagsRepository.save(tag);
  }

  async remove(id: string): Promise<void> {
    const result = await this.tagsRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Tag with ID ${id} not found.`);
    }
  }
}
