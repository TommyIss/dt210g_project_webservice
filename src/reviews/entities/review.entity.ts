import { User } from "src/users/entities/user.entity";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";


@Entity()
export class Review {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    objectId!: number;

    @ManyToOne(() => User, (user) => user.reviews, {onDelete: 'CASCADE'})
    user!: User;

    @Column({ type: 'int'})
    rating!: number;

    @Column({ type: 'text'})
    text!: string;

    @CreateDateColumn()
    created_at!: Date;

    @UpdateDateColumn()
    updated_at!: Date;
}