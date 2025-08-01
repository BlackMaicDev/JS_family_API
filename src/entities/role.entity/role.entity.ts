import { Column, Entity, OneToMany, PrimaryColumn, PrimaryGeneratedColumn } from 'typeorm';
import { UserRoleEntity } from '../user-role.entity/user-role.entity';


@Entity('roles')
export class RoleEntity {
   @PrimaryGeneratedColumn('uuid')
    id: string;
   @Column({ type: 'varchar', length: 255, unique: true, nullable: false })
    name: string;
   @Column({ type: 'text',  nullable: true })
    description: string;
   

    //Relationships
    @OneToMany(() => UserRoleEntity, (userRole) => userRole.role)
    userRoles: UserRoleEntity[];
}
