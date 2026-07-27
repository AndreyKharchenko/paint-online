import {
    ConnectedSocket,
    MessageBody,
    OnGatewayConnection,
    SubscribeMessage,
    WebSocketGateway,
    WebSocketServer,
} from '@nestjs/websockets';
import { Server, type WebSocket } from 'ws';
import type { 
    BroadCastConnectionProps, 
    ConnectionRequestDto, 
    ConnectionResponseDto, 
    DrawRequestDto, 
    PushUndoRequestDto, 
    RedoRequestDto, 
    UndoRequestDto 
} from './dto/messages.dto';

@WebSocketGateway({ 
    cors: {
        origin: '*',
    },
    path: '/ws'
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
    handleDrawEvent(
        @MessageBody() data: DrawRequestDto,
        @ConnectedSocket() client: WebSocket,
    ) {
        const event = 'draw';
        const drawParams = {...data, event};
        this.broadcastConnection(drawParams);
    }

    @SubscribeMessage('undo')
    handleUndoEvent(
        @MessageBody() data: UndoRequestDto,
        @ConnectedSocket() client: WebSocket,
    ) {
        const event = 'undo';
        const undoParams = {...data, event};
        this.broadcastConnection(undoParams);
    }

    @SubscribeMessage('push_undo')
    handlePushUndoEvent(
        @MessageBody() data: PushUndoRequestDto,
        @ConnectedSocket() client: WebSocket,
    ) {
        const event = 'push_undo';
        const pushUndoParams = {...data, event};
        this.broadcastConnection(pushUndoParams);
    }

    @SubscribeMessage('redo')
    handleRedoEvent(
        @MessageBody() data: RedoRequestDto,
        @ConnectedSocket() client: WebSocket,
    ) {
        const event = 'redo';
        const redoParams = {...data, event};
        this.broadcastConnection(redoParams);
    }

    connectionHandler(client: WebSocket, data: ConnectionResponseDto) {
        client.id = data.id;
        this.broadcastConnection(data);
    }

    broadcastConnection(data: BroadCastConnectionProps) {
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