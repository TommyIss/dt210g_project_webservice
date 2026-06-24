import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Review } from './entities/review.entity';
import { Repository } from 'typeorm';
import { CreateReviewDto } from './dto/create-review.dto';
import { User } from 'src/users/entities/user.entity';
import { UpdateReviewDto } from './dto/update-review.dto';

@Injectable()
export class ReviewsService {
    constructor(
        @InjectRepository(Review)
        private readonly reviewsRepo: Repository<Review>
    ) {}

    async create(dto: CreateReviewDto, user: User) {
        try {
            const review = this.reviewsRepo.create({
                ...dto,
                user
            });

            const savedReview = await this.reviewsRepo.save(review);

            return {
                message: 'Recensionen har sparats',
                review: savedReview
            }
        } catch (error) {
            throw new BadRequestException('Kunde inte skapa recension.')
        }
    }

    async findByObjectId(objectId: number) {
        try {
            const reviews = await this.reviewsRepo.find({
                where: { objectId }
            });

            return reviews;
        } catch (error) {
            throw new BadRequestException('Kunde inte hämta recensioner.')
        }
    }

    async update(id: number, dto: UpdateReviewDto, user: User) {
        try {
            const review = await this.reviewsRepo.findOne({
                where: { id },
                relations: {user: true}
            });

            if(!review) {
                throw new NotFoundException('Recensionen hittades inte.');
            }

            if(review.user.id !== user.id) {
                throw new ForbiddenException('Du kan inte uppdatera någon annans recension.');
            }

            Object.assign(review, dto);

            const savedReview = await this.reviewsRepo.save(review);

            return {
                message: `Recenstion med id ${id}`,
                updatedReview: savedReview
            }
        } catch (error) {
            if(error instanceof NotFoundException || error instanceof ForbiddenException) throw error;

            throw new BadRequestException('Kunde inte uppdatera recensionen');
        }
    }

    async remove(id: number, user: User) {
        try {
            const review = await this.reviewsRepo.findOne({
                where: { id },
                relations: {user: true}
            });

            if(!review) {
                throw new NotFoundException('Recensionen hittades inte.');
            }

            if(review.user.id !== user.id) {
                throw new ForbiddenException('Du kan inte ta bort någon annans recension.');
            }

            await this.reviewsRepo.remove(review);

            return {
                message: `Recensionen med id ${id} har raderats!`
            }
        } catch (error) {
            if(error instanceof NotFoundException || error instanceof ForbiddenException) throw error;

            throw new BadRequestException('Kunde inte uppdatera recensionen');
        }
    }
}
