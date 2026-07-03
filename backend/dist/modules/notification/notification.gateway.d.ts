import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
export declare class NotificationGateway implements OnGatewayConnection, OnGatewayDisconnect {
    server: Server;
    private logger;
    handleConnection(client: Socket): void;
    handleDisconnect(client: Socket): void;
    handleJoinRoom(client: Socket, data: {
        userId: number;
        userType: string;
    }): {
        event: string;
        data: {
            room: string;
        };
    };
    handleLeaveRoom(client: Socket, data: {
        userId: number;
        userType: string;
    }): void;
    sendToUser(userId: number, userType: string, event: string, data: any): void;
    sendToAllAdmins(event: string, data: any): void;
    broadcast(event: string, data: any): void;
}
