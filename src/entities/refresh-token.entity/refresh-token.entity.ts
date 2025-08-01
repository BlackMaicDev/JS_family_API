import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { UserEntity } from '../user.entity/user.entity';

@Entity('refresh_tokens')
export class RefreshTokenEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;
    @Column({ type:'uuid', nullable: false })
    user_id: string;
    @Column({ type: 'varchar', length: 255, nullable: false, unique: true })
    token: string;
    @Column({ type: 'timestamp', nullable: false })
    expires_at: Date;
    @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created_at: Date;



    // ความสัมพันธ์ Many-to-One: RefreshToken หลายอันสามารถเป็นของ User คนเดียว
  @ManyToOne(() => UserEntity, user => user.refreshTokens, { onDelete: 'CASCADE' }) // เพิ่ม onDelete: 'CASCADE' เพื่อให้ RefreshToken ถูกลบเมื่อ User ถูกลบ
  @JoinColumn({ name: 'user_id' }) // ระบุว่าคอลัมน์ user_id ใน RefreshToken เป็น Foreign Key
  user: UserEntity; // นี่คือ property ที่ใช้สำหรับเข้าถึง User object ที่เกี่ยวข้อง
}
