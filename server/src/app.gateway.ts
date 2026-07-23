import {
    ConnectedSocket,
    MessageBody,
    OnGatewayConnection,
    SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, type WebSocket } from 'ws';
import type { ConnectionRequestDto, ConnectionResponseDto, DrawRequestDto, DrawResponseDto } from './dto/messages.dto';

@WebSocketGateway({ 
    cors: {
        origin: '*',
    }
})
export class AppGateway implements OnGatewayConnection {
    @WebSocketServer()
    server: Server;

    handleConnection(ws: WebSocket) {
        // ws.send("Ты успешно подключился");
    }

    @SubscribeMessage('connection')
    handleConnectionEvent(
        @MessageBody() data: ConnectionRequestDto,
        @ConnectedSocket() client: WebSocket,
    ) {
        const event = 'connection';
        const connectionParams = {...data, event};
        this.connectionHandler(client, connectionParams);
    }

    @SubscribeMessage('draw')
    handleMessageEvent(
        @MessageBody() data: DrawRequestDto,
        @ConnectedSocket() client: WebSocket,
    ) {
        const event = 'draw';
        const drawParams = {...data, event};
        this.broadcastConnection(client, drawParams);
    }

    connectionHandler(client: WebSocket, data: ConnectionResponseDto) {
        client.id = data.id;
        this.broadcastConnection(client, data);
    }

    broadcastConnection(client: WebSocket, data: ConnectionResponseDto | DrawResponseDto) {
        // В clients хранятся все открытые сокеты на данный момент
        this.server.clients.forEach((client: WebSocket) => {
            // Если id клиента совпадает с msg.id 
            // то всем таким клиентам нужно отправить сообщение о подключении нового клиента
            if (client?.id === data.id) {
                client.send(JSON.stringify(data));
            }
        })
    }
}