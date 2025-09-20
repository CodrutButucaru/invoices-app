import { Injectable, NestMiddleware } from '@nestjs/common';

@Injectable()
export class PaginationMiddleware implements NestMiddleware {
  use(req: any, _res: any, next: () => void) {
    const p = parseInt(req.query.page ?? '1', 10);
    const ps = parseInt(req.query.pageSize ?? '10', 10);
    req.query.page = Number.isFinite(p) && p > 0 ? p : 1;
    req.query.pageSize = Number.isFinite(ps) && ps > 0 && ps <= 50 ? ps : 10;
    next();
  }
}
