import { CanActivate, ExecutionContext, ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Observable } from "rxjs";
import { Review } from "src/reviews/entities/review.entity";
import { Repository } from "typeorm";


@Injectable()
export class AdminOrAuthorGuard implements CanActivate {
    constructor(
        @InjectRepository(Review)
        private readonly reviewsRepo: Repository<Review>
    ) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const req = context.switchToHttp().getRequest();
        const user = req.user;
        const reviewId = Number(req.params.id);

        const review = await this.reviewsRepo.findOne({
            where: { id: reviewId},
            relations: { user: true}
        });

        if(!review) {
            throw new NotFoundException('Recensionen hittades inte.');
        }

        if(user.role === 'admin') {
            return true;
        }

        if(review.user.id === user.id) {
            return true;
        }

        throw new ForbiddenException('Du äger inte denna recension.');

    }
}