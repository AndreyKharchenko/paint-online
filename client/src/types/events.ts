export type ConnectionEvent = {
  event: "connection";
  id: number;
  username: string;
};

export type BrushFigure = {
  type: "brush";
  x: number;
  y: number;
  color: string;
};

export type EraserFigure = {
  type: "eraser";
  x: number;
  y: number;
};

export type RectFigure = {
  type: "rect";
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
};

export type CircleFigure = {
  type: "circle";
  x: number;
  y: number;
  radius: number;
  color: string;
};

export type LineFigure = {
  type: "line";
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  color: string;
};

export type FinishFigure = {
  type: "finish";
}

export type Figure = BrushFigure | EraserFigure | RectFigure | CircleFigure | LineFigure | FinishFigure;

export type DrawEvent<T> = {
  event: "draw";
  id: number;
  username: string;
  figure: T
};

export type DrawEventType = DrawEvent<Figure>;

export type UndoEvent = {
  event: "undo";
  id: number;
  username: string;
};

export type PushUndoEvent = {
  event: "push_undo";
  id: number;
  username: string;
  imgDataUrl: string;
};

export type WebSocketMessage = ConnectionEvent | DrawEventType | UndoEvent | PushUndoEvent;