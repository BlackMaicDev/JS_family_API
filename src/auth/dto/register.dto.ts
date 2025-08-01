// src/auth/dto/register.dto.ts
import { IsString, IsEmail, MinLength, IsOptional } from 'class-validator';

export class RegisterDto {
  @IsString()
    username: string;
    @IsEmail()
    email: string;
    @IsString()
    password_hash: string;

    @IsOptional()
    @IsString()
    first_name?: string;
    @IsOptional()
    @IsString()
    last_name?: string;
    @IsOptional()
    @IsString()
    profile_picture_url?: string;
    @IsOptional()
    @IsString()
    bio?: string;
}