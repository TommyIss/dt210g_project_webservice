import { Controller, Get, Param, ParseIntPipe, Query, Req } from '@nestjs/common';
import { MoviesService } from './movies.service';

@Controller('movies')
export class MoviesController {

    constructor(
        private readonly moviesService: MoviesService
    ) {}
    @Get(':movieId')
    getMovie(
        @Param('movieId', ParseIntPipe) movieId: number,
        @Req() req: any
    ) {
        return this.moviesService.getMovie(movieId, req.user);
    }

    @Get()
    searchMovies(@Query('q') query: string) {
        return this.moviesService.searchMovie(query);
    }


}
