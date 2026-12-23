import { JwtService } from '@nestjs/jwt';
import { OnGatewayConnection, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { RealtimeEvent } from './realtime.rules';

@WebSocketGateway({ cors: { origin: true, credentials: true } })
export class RealtimeGateway implements OnGatewayConnection {
  @WebSocketServer()
  server!: Server;

  constructor(private readonly jwtService: JwtService) {}

  // Đọc token khi kết nối để xếp người dùng vào đúng phòng
  async handleConnection(client: Socket) {
    const token = client.handshake.auth?.token;
    if (!token) return; // khách chưa đăng nhập chỉ nhận tín hiệu công khai

    try {
      const payload = await this.jwtService.verifyAsync(token);
      await client.join([`user:${payload.sub}`, `role:${payload.role}`]);
    } catch {
      client.disconnect();
    }
  }

  publish(event: RealtimeEvent) {
    const message = { topic: event.topic };
    if (event.rooms === 'all') {
      this.server.emit('data:changed', message);
    } else {
      this.server.to(event.rooms).emit('data:changed', message);
    }
  }
}
