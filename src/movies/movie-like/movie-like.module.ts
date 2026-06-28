import { Module } from '@nestjs/common';
import { MovieLikeService } from './movie-like.service';
import { MovieLikeController } from './movie-like.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MovieLike } from './entities/movie-like.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MovieLike])],
  providers: [MovieLikeService],
  controllers: [MovieLikeController],
  exports: [MovieLikeService]
})
export class MovieLikeModule {}
