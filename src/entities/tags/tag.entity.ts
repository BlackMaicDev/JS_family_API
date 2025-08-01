import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import { PostEntity } from "../posts/post.entity";

@Entity('tags')
export class TagEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ length: 255, unique: true, nullable: false })
    name: string;

    @Column({ length: 100, unique: true, nullable: true })
    slug: string;

    @ManyToMany(() => PostEntity, post => post.tags)
    posts: PostEntity[];
}