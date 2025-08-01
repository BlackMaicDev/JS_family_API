import { join } from "path";
import { Column, Entity, JoinTable, ManyToMany, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { UserEntity } from "../user.entity/user.entity";
import { CategoryEntity } from "../categories/category.entity";
import { TagEntity } from "../tags/tag.entity";
import { CommentEntity } from "../comment.entity/comment.entity";

@Entity('posts')
export class PostEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({name: 'user_id'})
    userId: string;

    @Column({length: 255})
    title: string;

    @Column({length: 255, nullable: true, unique: true})
    slug: string;

    @Column('text')
    content: string;

    @Column({type: 'text', nullable: true})
    excerpt: string;

    @Column({name: 'thumbnail', nullable: true,length: 255})
    thumbnailUrl: string;

    @Column({length: 255, default: 'draft'})
    status: string;

    @Column({ name: 'published_at', type: 'timestamp', nullable: true})
    publishedAt: Date;

    @Column({ name: 'view_count', default: 0 })
    viewCount: number;

    @Column({ name: 'created_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdAt: Date;

    @Column({ name: 'updated_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
    updatedAt: Date;

    //relationships with users
    @ManyToOne(() => UserEntity, user => user.posts)
    @JoinTable({ name: 'user_id' })
    user: UserEntity

    @ManyToMany(() => CategoryEntity)
    @JoinTable({
        name: 'post_categories',
        joinColumn: { name: 'post_id', referencedColumnName: 'id' },
        inverseJoinColumn: { name: 'category_id', referencedColumnName: 'id' }
    })
    categories: CategoryEntity[];

    @ManyToMany(() => TagEntity)
    @JoinTable({
        name: 'post_tags',
        joinColumn: { name: 'post_id', referencedColumnName: 'id' },
        inverseJoinColumn: { name: 'tag_id', referencedColumnName: 'id' }
    })
    tags: TagEntity[];

    // เพิ่มความสัมพันธ์ One-to-Many กับ comments
  @OneToMany(() => CommentEntity, comment => comment.post)
  comments: CommentEntity[];
}