import { Controller, Get, Param, ParseIntPipe, Query, Req, UseGuards } from '@nestjs/common';
import { MoviesService } from './movies.service';
import { OptionalJwtAuthGuard } from 'src/auth/optional-jwt-auth.guard';

@Controller('movies')
export class MoviesController {

    constructor(
        private readonly moviesService: MoviesService
    ) {}
    @UseGuards(OptionalJwtAuthGuard)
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
