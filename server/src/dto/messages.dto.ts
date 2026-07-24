export type BaseEventRequest = {
    id: number;
    username: string;
}

export type BaseEventResponse =  BaseEventRequest & {
    event: string;
}

export type ConnectionRequestDto = BaseEventRequest;

export type ConnectionResponseDto = BaseEventResponse;

export type DrawRequestDto = BaseEventRequest;

export type DrawResponseDto = BaseEventResponse;

export type UndoRequestDto = BaseEventRequest;

export type UndoResponseDto = BaseEventResponse;

export type PushUndoRequestDto = BaseEventRequest & {
    imgDataUrl: string;
}

export type PushUndoResponseDto = PushUndoRequestDto & BaseEventResponse;

export type RedoRequestDto = BaseEventRequest;

export type RedoResponseDto = BaseEventResponse;

export type BroadCastConnectionProps = ConnectionResponseDto | DrawResponseDto | UndoResponseDto | PushUndoResponseDto | RedoResponseDto;