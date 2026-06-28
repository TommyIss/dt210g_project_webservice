import { Module } from '@nestjs/common';
import { MoviesController } from './movies.controller';
import { MoviesService } from './movies.service';
import { TmdbModule } from 'src/tmdb/tmdb.module';
import { MovieLikeModule } from './movie-like/movie-like.module';

@Module({
  imports: [
    TmdbModule,
    MovieLikeModule,   
  ],
  controllers: [MoviesController],
  providers: [MoviesService],
})
export class MoviesModule {}
