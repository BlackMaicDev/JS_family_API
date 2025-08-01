import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import { PostEntity } from "../posts/post.entity";

@Entity('categories')
export class CategoryEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ length: 255, unique: true, nullable: false })
    name: string;

    @Column({ length: 255, unique: true, nullable: true })
    slug: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @ManyToMany(() => PostEntity, post => post.categories)
    posts: PostEntity[];
    
}