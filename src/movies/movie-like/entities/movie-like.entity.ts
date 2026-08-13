import { User } from "src/users/entities/user.entity";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class MovieLike {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    movieId!: number;

    @ManyToOne(() => User, { eager: true, onDelete: 'CASCADE'})
    user!: User;

    @CreateDateColumn()
    created_at!: Date;
}
