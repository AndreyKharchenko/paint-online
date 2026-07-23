export interface ConnectionRequestDto {
    id: number;
    username: string;
}

export interface ConnectionResponseDto extends ConnectionRequestDto {
    event: string;
}

export interface DrawRequestDto {
    id: number;
    username: string;
}

export interface DrawResponseDto extends DrawRequestDto {
    event: string;
}

export interface UndoRequestDto {
    id: number;
    username: string;
    imgDataUrl: string;
}

export interface UndoResponseDto extends UndoRequestDto {
    event: string;
}