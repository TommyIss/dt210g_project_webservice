import { BadRequestException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { TmdbService } from 'src/tmdb/tmdb.service';
import { MovieLikeService } from './movie-like/movie-like.service';
import { User } from 'src/users/entities/user.entity';

@Injectable()
export class MoviesService {
    constructor(
        private readonly tmdbService: TmdbService,
        private readonly movieLikeService: MovieLikeService
    ) {}

    async getMovie(movieId: number, user?: User) {
        try {
            const movie = await this.tmdbService.getMovie(movieId);

            if(!movie || !movie.id) {
                throw new BadRequestException('Filmen kunde inte hittas!');
            } 

            const likesCount = await this.movieLikeService.countLikes(movieId);

            const likedByUser = user ? await this.movieLikeService.userHasLiked(movieId, user.id): false;

            return {
                ...movie,
                likesCount,
                likedByUser
            }
        } catch (error) {
            if(error instanceof BadRequestException) throw error;

            throw new InternalServerErrorException('Fel vid hämtning av filmdata');
        }
    }

    async searchMovie(query: string) {
        try {
            const result = await this.tmdbService.searchMovies(query);

            return result;
        } catch (error) {
            if(error instanceof BadRequestException) throw error;
            
            throw new InternalServerErrorException('Fel vid filmsökning');
        }
    }
}
