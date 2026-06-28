import { BadRequestException, ForbiddenException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import { MovieLike } from './entities/movie-like.entity';

@Injectable()
export class MovieLikeService {
    constructor(
        @InjectRepository(MovieLike)
        private readonly likeRepo: Repository<MovieLike>
    ) {}

    async likemovie(movieId: number, user: User) {
        try {
            const existing = await this.likeRepo.findOne({
                where: { movieId, user: { id: user.id }}
            });

            if(existing) {
                throw new ForbiddenException('Du har redan gillat filmen!')
            }

            const like = this.likeRepo.create({ movieId, user });

            const savedLike = await this.likeRepo.save(like);

            return {
                message: 'Du har gillat filmen',
                likedMovie: savedLike
            }

        } catch (error) {
            throw error instanceof ForbiddenException ? error: new BadRequestException('Kunde inte gilla filmen.');
        }
    }

    async unlikeMovie(movieId: number, user: User) {
        try {
            const existing = await this.likeRepo.findOne({
                where: { movieId, user: { id: user.id }}
            });

            if(!existing) {
                throw new BadRequestException('Du har inte gillat denna film.');
            }

            await this.likeRepo.remove(existing);
            return { message: 'Like borttaget'}
        } catch (error) {
            throw error instanceof BadRequestException ? error: new BadRequestException('Kunde inte ta bort like.');
        }
    }

    async countLikes(movieId: number) {
        return this.likeRepo.count({
            where: { movieId },
        });
    }

    async userHasLiked(movieId: number, userId: number) {
        const like = await this.likeRepo.findOne({
            where: { movieId, user: { id: userId }}
        });

        return !!like;
    }
}
