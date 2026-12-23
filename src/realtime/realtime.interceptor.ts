import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable, tap } from 'rxjs';
import { RealtimeGateway } from './realtime.gateway';
import { getEvents } from './realtime.rules';

@Injectable()
export class RealtimeInterceptor implements NestInterceptor {
  constructor(private readonly gateway: RealtimeGateway) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest();

    // tap chỉ chạy khi xử lý thành công, request lỗi sẽ không phát tín hiệu
    return next.handle().pipe(
      tap((body) => {
        const events = getEvents({
          method: request.method,
          path: request.path,
          userId: request.user?.sub,
          body,
        });
        for (const event of events) {
          this.gateway.publish(event);
        }
      }),
    );
  }
}
