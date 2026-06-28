import { Module } from '@nestjs/common';
import { ReviewsController } from './reviews.controller';
import { ReviewsService } from './reviews.service';
import { ReviewLikeModule } from './review-like/review-like.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Review } from './entities/review.entity';
import { ReviewLike } from './review-like/entities/review-like/review-like';
import { ReviewLikeController } from './review-like/review-like.controller';
import { ReviewLikeService } from './review-like/review-like.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Review, ReviewLike])
  ],
  controllers: [ReviewsController, ReviewLikeController],
  providers: [ReviewsService, ReviewLikeService]
})
export class ReviewsModule {}
