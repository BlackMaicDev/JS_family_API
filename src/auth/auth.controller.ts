import { Body, Controller, Get, HttpCode, HttpStatus, Post, Res, UnauthorizedException } from '@nestjs/common';
import { Response } from 'express';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) {}

    // Define your endpoints here, e.g., register, login, etc.
    @Get('get-user')
    async getUser() {
        return this.authService.getUser();
    }

    @Post('register')
    @HttpCode(HttpStatus.CREATED)
    async register(@Body() RegisterDto: RegisterDto) {
        return this.authService.register(RegisterDto);
    }

    @Post('login')
    @HttpCode(HttpStatus.OK)
    async login(@Body() loginDto: LoginDto, @Res({ passthrough: true }) response: Response) {
        
        const {accessToken, refreshToken} = await this.authService.login(loginDto);
        response.cookie('refreshToken', refreshToken, { httpOnly: true, secure: true, expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) });
        return { accessToken, refreshToken };
    }

    @Post('refresh')
    @HttpCode(HttpStatus.OK)
    async refresh(@Body('refreshToken') refreshToken: string) {
        if (!refreshToken) {
            throw new UnauthorizedException('Refresh token is required');
        }
        return this.authService.refreshToken(refreshToken);
    }

    @Post('logout')
    @HttpCode(HttpStatus.OK)
    async logout(@Body('refreshToken') refreshToken: string) {
        if (!refreshToken) {
            throw new UnauthorizedException('Refresh token not provided');
        }
        return this.authService.logout(refreshToken);
    }

}
