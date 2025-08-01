import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { RefreshTokensService } from 'src/refresh-tokens/refresh-tokens.service';
import { RolesService } from 'src/roles/roles.service';
import { UserRolesService } from 'src/user-roles/user-roles.service';
import { UsersService } from 'src/users/users.service';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcryptjs';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private refreshTokensService: RefreshTokensService, // <--- เพิ่ม
    private rolesService: RolesService, // <--- เพิ่ม
    private userRolesService: UserRolesService, // <--- เพิ่ม
    private configService: ConfigService, // <--- เพิ่ม
  ) {}

  async getUser() {
    const user = await this.usersService.getUserAll();
    if (!user) {
      throw new BadRequestException('User not found');
    }
    return user;
  }

  async register(registerDto: RegisterDto): Promise<{ message: string }> {
    const existingUser = await this.usersService.findOneByUsername(
      registerDto.username,
    );
    if (existingUser) {
      throw new BadRequestException('Username already exists');
    }

    const existingEmail = await this.usersService.findOneByEmail(
      registerDto.email,
    );
    if (existingEmail) {
      throw new BadRequestException('Email already exists');
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(registerDto.password_hash, 10);

    //สร้างผู้ใช้ใหม่
    const newUser = await this.usersService.createUser({
      username: registerDto.username,
      email: registerDto.email,
      password_hash: hashedPassword, // เก็บค่าที่ Hash แล้ว
      first_name: registerDto.first_name, // เพิ่มเติมจาก DTO
      last_name: registerDto.last_name, // เพิ่มเติมจาก DTO
    });

    // กำหนดบทบาท 'user' เริ่มต้น
    const userRole = await this.rolesService.findByname('user');
    if (!userRole) {
      // หากไม่มี role 'user' ในฐานข้อมูล ให้จัดการ error หรือสร้างขึ้นมา
      // ใน Production ควรตรวจสอบและสร้าง Role พื้นฐานตั้งแต่ตอน Deploy หรือ Seeding
      throw new InternalServerErrorException(
        'Default user role not found. Please seed roles.',
      );
    }
    await this.userRolesService.assignRoleToUser(newUser.id, userRole.id);

    return { message: 'User registered successfully' };
  }

  async login(
    loginDto: LoginDto,
  ): Promise<{ accessToken: string; refreshToken: string }> {
    const user = await this.usersService.findOneByUsername(loginDto.username);
    console.log('loginDto found:', loginDto);
    if (
      !user ||
      !(await bcrypt.compare(loginDto.password, user.password_hash))
    ) {
      throw new BadRequestException('Invalid username or password');
    }

    //Create AccessToken
    const payload = { username: user.username, sub: user.id };
    const accessToken = this.jwtService.sign(payload);

    //Create RefreshToken
    const refreshToken = await this.generateRefreshToken(user);

    return { accessToken, refreshToken };
  }

  async refreshToken(
    token: string,
  ): Promise<{ accessToken: string; refreshToken: string }> {
    const storedRefreshToken =
      await this.refreshTokensService.findByToken(token);
    if (!storedRefreshToken || storedRefreshToken.expires_at < new Date()) {
      throw new BadRequestException('Invalid refresh token');
    }

    await this.refreshTokensService.deleteRefreshToken(storedRefreshToken.id);

    //Create new AccessToken
    const payload = {
      username: storedRefreshToken.user.username,
      sub: storedRefreshToken.user.id,
    };
    const newAccessToken = this.jwtService.sign(payload);
    //Create new RefreshToken
    const newRefreshToken = await this.generateRefreshToken(
      storedRefreshToken.user,
    );

    return { accessToken: newAccessToken, refreshToken: newRefreshToken };
  }

  // Helper function ในการสร้าง Refresh Token
  private async generateRefreshToken(user: any): Promise<string> {
    const refreshTokenValue = this.jwtService.sign(
      { userId: user.id },
      {
        secret: this.configService.get<string>('JWT_SECRET'),
        expiresIn: this.configService.get<string>(
          'JWT_REFRESH_TOKEN_EXPIRATION_TIME',
        ),
      },
    );

    const expiresAt = new Date();
    const refreshTokenExpiration = this.configService.get<string>(
      'JWT_REFRESH_TOKEN_EXPIRATION_TIME',
    );
    if (!refreshTokenExpiration) {
      throw new InternalServerErrorException(
        'JWT_REFRESH_TOKEN_EXPIRATION_TIME is not defined in configuration',
      );
    }
    expiresAt.setDate(
      expiresAt.getDate() + parseInt(refreshTokenExpiration.replace('d', '')),
    ); // คำนวณวันหมดอายุจาก '7d'

    await this.refreshTokensService.createRefreshToken(
      user.id,
      refreshTokenValue,
      expiresAt,
    );
    return refreshTokenValue;
  }

  async logout(refreshToken: string): Promise<{ message: string }> {
    await this.refreshTokensService.deleteRefreshToken(refreshToken);
    return { message: 'Logged out successfully' };
  }
}
