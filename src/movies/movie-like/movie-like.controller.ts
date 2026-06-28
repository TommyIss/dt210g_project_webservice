import { Controller, Delete, Param, ParseIntPipe, Post, Req, UseGuards } from '@nestjs/common';
import { MovieLikeService } from './movie-like.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('movie-like')
export class MovieLikeController {
    constructor(
        private readonly movieLikeService: MovieLikeService
    ) {}

    @UseGuards(AuthGuard('jwt'))
    @Post(':movieId/like')
    likeMovie(
        @Param('movieId', ParseIntPipe) movieId: number,
        @Req() req: any
    ) {
        return this.movieLikeService.likemovie(movieId, req.user);
    }

    @UseGuards(AuthGuard('jwt'))
    @Delete(':movieId/like')
    unlikeMovie(
        @Param('movieId', ParseIntPipe) movieId: number,
        @Req() req: any
    ) {
        return this.movieLikeService.unlikeMovie(movieId, req.user);
    }
}
