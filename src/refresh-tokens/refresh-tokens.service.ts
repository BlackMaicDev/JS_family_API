import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { RefreshTokenEntity } from 'src/entities/refresh-token.entity/refresh-token.entity';
import { Repository } from 'typeorm';

@Injectable()
export class RefreshTokensService {
    constructor(
    @InjectRepository(RefreshTokenEntity)
    private refreshTokenRepository: Repository<RefreshTokenEntity>,
  ) {}

  async createRefreshToken(userId: string, token: string, expiresAt: Date): Promise<RefreshTokenEntity> {
    const refreshToken = this.refreshTokenRepository.create({
      user_id: userId,
      token: token,
      expires_at: expiresAt,
    });
    return this.refreshTokenRepository.save(refreshToken);
  }

  async findByToken(token: string): Promise<RefreshTokenEntity | null> {
    return this.refreshTokenRepository.findOne({ where: { token }, relations: ['user'] });
  }

  async deleteRefreshToken(token: string): Promise<void> {
    await this.refreshTokenRepository.delete({ token });
  }
}
