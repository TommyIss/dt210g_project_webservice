import { BadRequestException, ForbiddenException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ReviewLike } from './entities/review-like/review-like';
import { Repository } from 'typeorm';
import { Review } from '../entities/review.entity';
import { User } from 'src/users/entities/user.entity';

@Injectable()
export class ReviewLikeService {
    constructor(
        @InjectRepository(ReviewLike)
        private readonly likeRepo: Repository<ReviewLike>,

        @InjectRepository(Review)
        private readonly reviewsRepo: Repository<Review>
    ) {}

    async likeReview(reviewId: number, user: User) {
        try {
            const review = await this.reviewsRepo.findOne({ where: { id: reviewId }});

            if(!review) throw new BadRequestException('Recentionen finns inte!');

            const existing = await this.likeRepo.findOne({
                where: {review: {id: reviewId} , user: { id: user.id}}
            });

            if(existing) throw new ForbiddenException('Du har redan gillat denna recensionen');

            const like = this.likeRepo.create({ review, user});
            const savedLike = await this.likeRepo.save(like)
            return {
                message: 'Du har gillat recensionen',
                likedRecension: savedLike
            };
        } catch (error) {
            if(error instanceof BadRequestException || error instanceof ForbiddenException) throw error;

            throw new InternalServerErrorException('Kunde inte gilla recensionen');
        }
    }

    async unlikeReview(reviewId: number, user: User) {
        try {
            const existing = await this.likeRepo.findOne({
                where: {review: { id: reviewId }, user: { id: user.id }}
            });

            if(!existing) throw new BadRequestException('Du har inte gillat denna recensionen');

            await this.likeRepo.remove(existing);

            return { message: 'Like är borttagen'}
        } catch (error) {
            if(error instanceof BadRequestException) throw error;

            throw new InternalServerErrorException('Kunde inte ta bort like');
        }
    }

    async countLikes(reviewId: number) {
        return this.likeRepo.count({
            where: { review: { id: reviewId }}
        });
    }

    async userHasLiked(reviewId: number, userId: number) {
        const like = await this.likeRepo.findOne({
            where: {review: { id: reviewId }, user: { id: userId}}
        });

        return !!like;
    }
}
