import { Optional } from "@nestjs/common";
import { ArrayMinSize, IsArray, IsNotEmpty, IsString, IsUrl, IsUUID } from "class-validator";

export class PostDto {
    @IsUUID()
    @IsNotEmpty()
    userId: string;

    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsNotEmpty()
    slug: string;

    @IsString()
    @IsNotEmpty()
    content: string;

    @IsString()
    @Optional()
    excerpt?: string;

    @IsUrl()
    @Optional()
    thumbnailUrl?: string;

    @IsString()
    @Optional()
    status?: 'draft' | 'published' | 'archived';

    @IsArray()
    @IsUUID('4', { each: true })
    @ArrayMinSize(1)
    @IsNotEmpty()
    categoryIds: string[];

    @IsArray()
    @IsUUID('4', { each: true })
    @Optional()
    tagIds: string[];
}

import {PartialType} from '@nestjs/mapped-types';
export class UpdatePostDto extends  PartialType(PostDto) {}