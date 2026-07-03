import {
    WebSocketGateway,
    WebSocketServer,
    OnGatewayConnection,
    OnGatewayDisconnect,
    SubscribeMessage,
    ConnectedSocket,
    MessageBody,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';

/**
 * NOTIFICATION GATEWAY - WebSocket Gateway cho thông báo real-time
 * Chức năng: Quản lý kết nối WebSocket, room-based messaging (user/admin), gửi notification real-time.
 */
@WebSocketGateway({
    cors: {
        origin: '*',
    },
    namespace: '/notifications',
})
export class NotificationGateway implements OnGatewayConnection, OnGatewayDisconnect {
    @WebSocketServer()
    server: Server;

    private logger = new Logger('NotificationGateway');

    handleConnection(client: Socket) {
        this.logger.log(`Client connected: ${client.id}`);
    }

    handleDisconnect(client: Socket) {
        this.logger.log(`Client disconnected: ${client.id}`);
    }

    /**
     * Client join room theo userId
     * Client gửi: { userId: 1, userType: 'customer' }
     */
    @SubscribeMessage('joinRoom')
    handleJoinRoom(
        @ConnectedSocket() client: Socket,
        @MessageBody() data: { userId: number; userType: string },
    ) {
        const room = `${data.userType}_${data.userId}`;
        client.join(room);
        this.logger.log(`Client ${client.id} joined room: ${room}`);
        return { event: 'joinedRoom', data: { room } };
    }

    /**
     * Client leave room
     */
    @SubscribeMessage('leaveRoom')
    handleLeaveRoom(
        @ConnectedSocket() client: Socket,
        @MessageBody() data: { userId: number; userType: string },
    ) {
        const room = `${data.userType}_${data.userId}`;
        client.leave(room);
        this.logger.log(`Client ${client.id} left room: ${room}`);
    }

    /**
     * Gửi notification tới user cụ thể
     */
    sendToUser(userId: number, userType: string, event: string, data: any) {
        const room = `${userType}_${userId}`;
        this.server.to(room).emit(event, data);
    }

    /**
     * Gửi notification tới tất cả admin
     */
    sendToAllAdmins(event: string, data: any) {
        this.server.emit(event, { ...data, target: 'admin' });
    }

    /**
     * Broadcast notification tới tất cả user
     */
    broadcast(event: string, data: any) {
        this.server.emit(event, data);
    }
}
