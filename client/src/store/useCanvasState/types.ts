export type CanvasState = {
  canvas: HTMLCanvasElement | null;
  undoList: string[];
  redoList: string[];
  username: string;
  sessionid: string | null;
  socket: WebSocket | null;
}

export type CanvasActions = {
  setCanvas: (tool: CanvasState['canvas']) => void;
  setUsername: (username: CanvasState['username']) => void;
  setSessionId: (sessionid: CanvasState['sessionid']) => void;
  setSocket: (username: CanvasState['socket']) => void;
  pushToUndoList: (dataUrl: string) => void;
  pushToRedoList: (dataUrl: string) => void;
  undo: () => void;
  redo: () => void;
  setUndoList: (undoList: string[]) => void;
  setRedoList: (redoList: string[]) => void;
}

export type CanvasStore = CanvasState & CanvasActions;