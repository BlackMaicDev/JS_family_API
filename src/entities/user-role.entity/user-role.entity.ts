import { Entity, JoinColumn, JoinTable, ManyToMany, ManyToOne, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";
import { UserEntity } from "../user.entity/user.entity";
import { RoleEntity } from "../role.entity/role.entity";

@Entity('user_roles')
export class UserRoleEntity {

@PrimaryColumn('uuid', { name: 'user_id' })
user_id: string;

@PrimaryColumn('uuid', { name: 'role_id' })
role_id: string;

@ManyToOne(() => UserEntity, user => user.userRoles, { onDelete: 'CASCADE' })
@JoinColumn({ name: 'user_id' })
user: UserEntity;

@ManyToOne(() => RoleEntity, role => role.userRoles, { onDelete: 'CASCADE' })
@JoinColumn({ name: 'role_id' })
role: RoleEntity;
}
