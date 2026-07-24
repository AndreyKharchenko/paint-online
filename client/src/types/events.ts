import { EVENTS } from "../constants/events";
import { FIGURES } from "../constants/figures";

export type BrushFigure = {
  type: FIGURES.BRUSH;
  x: number;
  y: number;
  color: string;
};

export type EraserFigure = {
  type: FIGURES.ERASER;
  x: number;
  y: number;
};

export type RectFigure = {
  type: FIGURES.RECT;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
};

export type CircleFigure = {
  type: FIGURES.CIRCLE;
  x: number;
  y: number;
  radius: number;
  color: string;
};

export type LineFigure = {
  type: FIGURES.LINE;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  color: string;
};

export type FinishFigure = {
  type: FIGURES.FINISH;
}

export type Figure = BrushFigure | EraserFigure | RectFigure | CircleFigure | LineFigure | FinishFigure;

export type Event = {
  id: number;
  username: string;
}

export type ConnectionEvent = Event & {
  event: EVENTS.CONNECTION;
};

export type DrawEvent = Event & {
  event: EVENTS.DRAW;
  figure: Figure;
};

export type UndoEvent = Event & {
  event: EVENTS.UNDO;
};

export type PushUndoEvent = Event & {
  event: EVENTS.PUSH_UNDO;
  imgDataUrl: string;
};

export type RedoEvent = Event & {
  event: EVENTS.REDO;
};

export type WebSocketMessage = ConnectionEvent | DrawEvent | UndoEvent | PushUndoEvent | RedoEvent;