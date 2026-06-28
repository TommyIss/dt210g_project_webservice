import { Review } from "src/reviews/entities/review.entity";
import { User } from "src/users/entities/user.entity";
import { CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";


@Entity()
export class ReviewLike {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => Review, { onDelete: 'CASCADE'})
    review!: Review;

    @ManyToOne(() => User, { onDelete: 'CASCADE'})
    user!: User;

    @CreateDateColumn()
    created_at!: Date;
}
