import { Entity,PrimaryGeneratedColumn,Column,CreateDateColumn,UpdateDateColumn,OneToMany } from 'typeorm';
import {UserRoleEntity} from '../user-role.entity/user-role.entity';
import { RefreshTokenEntity } from '../refresh-token.entity/refresh-token.entity';
import { PostEntity } from '../posts/post.entity';
import { CommentEntity } from '../comment.entity/comment.entity';


@Entity('users')
export class UserEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;
    @Column({ type: 'varchar', length: 255, unique: true,nullable: false })
    username: string;
    @Column({ type: 'varchar', length: 255, unique: true,nullable: false })
    email: string;
    @Column({ type: 'varchar', length: 255, nullable: false })
    password_hash: string;
    @Column({ type: 'varchar', length: 255, nullable: true })
    first_name: string;
    @Column({ type: 'varchar', length: 255, nullable: true })
    last_name: string;
    @Column({ type: 'varchar', length: 255, nullable: true })
    profile_picture_url: string;
    @Column({ type: 'varchar', length: 255, nullable: true })
    bio: string;
    @Column({ type: 'boolean', default: true })
    is_active: boolean;
    @CreateDateColumn({ type: 'timestamp' ,default: () => 'CURRENT_TIMESTAMP' })
    created_at: Date;
    @UpdateDateColumn({ type: 'timestamp' ,default: () => 'CURRENT_TIMESTAMP' })
    updated_at: Date;

    //Relationships
    @OneToMany(() => UserRoleEntity, (userRole) => userRole.user)
    userRoles: UserRoleEntity[];
    @OneToMany(() => RefreshTokenEntity, refreshToken => refreshToken.user)
    refreshTokens: RefreshTokenEntity[];

    @OneToMany(() => PostEntity, post => post.user)
    posts: PostEntity[];

    // เพิ่มความสัมพันธ์ One-to-Many กับ comments
  @OneToMany(() => CommentEntity, comment => comment.user)
  comments: CommentEntity[];
}
