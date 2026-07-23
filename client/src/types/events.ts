export type ConnectionEvent = {
  event: "connection";
  id: number;
  username: string;
};

export type BrushFigure = {
  type: "brush";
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

export type FinishFigure = {
  type: "finish";
}

export type Figure = BrushFigure | RectFigure | FinishFigure;

export type DrawEvent<T> = {
  event: "draw";
  id: number;
  username: string;
  figure: T
};

export type DrawEventType = DrawEvent<Figure>;

export type WebSocketMessage = ConnectionEvent | DrawEventType;