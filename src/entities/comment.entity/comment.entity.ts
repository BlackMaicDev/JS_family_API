import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { PostEntity } from "../posts/post.entity";
import { UserEntity } from "../user.entity/user.entity";

@Entity('comments')
export class CommentEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'post_id' })
  postId: string;

  @Column({ name: 'user_id', nullable: true })
  userId: string;

  @Column({ name: 'author_name', length: 100, nullable: true })
  authorName: string;

  @Column({ name: 'author_email', length: 255, nullable: true })
  authorEmail: string;

  @Column('text')
  content: string;

  @Column({ name: 'parent_comment_id', nullable: true })
  parentCommentId: string;

  @Column({ length: 50, default: 'pending' })
  status: 'pending' | 'approved' | 'spam';

  @Column({ name: 'created_at', type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @Column({ name: 'updated_at', type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  updatedAt: Date;

  // ความสัมพันธ์ Many-to-One กับตาราง posts
  @ManyToOne(() => PostEntity, post => post.comments)
  @JoinColumn({ name: 'post_id' })
  post: PostEntity;

  // ความสัมพันธ์ Many-to-One กับตาราง users (ถ้าผู้แสดงความเห็นเป็น User ที่ลงทะเบียน)
  @ManyToOne(() => UserEntity, user => user.comments, { nullable: true })
  @JoinColumn({ name: 'user_id' })
  user: UserEntity;

  // ความสัมพันธ์แบบ Self-referencing สำหรับ Reply (Many-to-One)
  @ManyToOne(() => CommentEntity, comment => comment.replies, { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'parent_comment_id' })
  parentComment: CommentEntity;

  // ความสัมพันธ์แบบ Self-referencing สำหรับ Reply (One-to-Many)
  // แก้ไข: ใช้ arrow function ที่ถูกต้อง
  @OneToMany(() => CommentEntity, comment => comment.parentComment)
  replies: CommentEntity[];
}