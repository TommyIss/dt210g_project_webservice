import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";
import { Observable } from "rxjs";

@Injectable()
export class AdminOrOwnerGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
        const req = context.switchToHttp().getRequest();
        const user = req.user;
        const requestedId = Number(req.params.id);

        if(user.role === 'admin') {
            return true;
        }

        if(user.id === requestedId) {
            return true;
        }

        throw new ForbiddenException('Endast admin eller kontos ägaren');
    }
}