import {
  ExceptionFilter, Catch, ArgumentsHost,
  HttpException, HttpStatus,
} from '@nestjs/common';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse();
    const req = ctx.getRequest();

    const isHttp = exception instanceof HttpException;
    const status = isHttp ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
    const payload = isHttp ? (exception as HttpException).getResponse() : 'Internal server error';

    const error =
      typeof payload === 'string'
        ? { message: payload }
        : payload;

    res.status(status).json({
      statusCode: status,
      path: req.originalUrl ?? req.url,
      timestamp: new Date().toISOString(),
      ...error,
    });
  }
}
