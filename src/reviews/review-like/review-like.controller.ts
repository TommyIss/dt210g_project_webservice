import { Controller, Delete, Param, ParseIntPipe, Post, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ReviewLikeService } from './review-like.service';

@Controller('review-like')
export class ReviewLikeController {
    constructor( private readonly likeService: ReviewLikeService) {}
    
    @UseGuards(AuthGuard('jwt'))
    @Post(':id/like')
    like(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
        return this.likeService.likeReview(id, req.user);
        
    }

    @UseGuards(AuthGuard('jwt'))
    @Delete(':id/like')
    unlike(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
        return this.likeService.unlikeReview(id, req.user);
    }
    
}