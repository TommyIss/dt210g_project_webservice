import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { AuthGuard } from '@nestjs/passport';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { AdminOrAuthorGuard } from 'src/auth/admin-author.guard';

@Controller('reviews')
export class ReviewsController {
    constructor(
        private readonly reviewsService: ReviewsService
    ) {}

    @UseGuards(AuthGuard)
    @Post()
    create(@Body() dto: CreateReviewDto, @Req() req: any) {
        return this.reviewsService.create(dto, req.user);
    }

    @Get(':objectId')
    findByObjectId(@Param('objectId', ParseIntPipe) objectId) {
        return this.reviewsService.findByObjectId(objectId);
    }

    @UseGuards(AuthGuard, AdminOrAuthorGuard)
    @Patch(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdateReviewDto,
        @Req() req: any
    ) {
        return this.reviewsService.update(id, dto, req.user);
    }

    @UseGuards(AuthGuard, AdminOrAuthorGuard)
    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
        this.reviewsService.remove(id, req.user);
    }
}
