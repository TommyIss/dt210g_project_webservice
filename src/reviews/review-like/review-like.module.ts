import { Module } from '@nestjs/common';
import { ReviewLikeService } from './review-like.service';
import { ReviewLikeController } from './review-like.controller';

@Module({
  providers: [ReviewLikeService],
  controllers: [ReviewLikeController]
})
export class ReviewLikeModule {}
