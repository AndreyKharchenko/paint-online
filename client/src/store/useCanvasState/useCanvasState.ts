import { create } from 'zustand'
import { CanvasStore } from './types';

export const useCanvasState = create<CanvasStore>()((set) => ({
  canvas: null,
  undoList: [], // действия, которые мы сделали
  redoList: [], // действия, которые мы отменили
  username: "",
  sessionid: null,
  socket: null,
  setCanvas: (canvas) => set(() => ({ canvas: canvas })),
  setUsername: (username) => set(() => ({ username: username })),
  setSessionId: (sessionid) => set(() => ({ sessionid: sessionid })),
  setSocket: (socket) => set(() => ({ socket: socket })),
  pushToUndoList: (dataUrl) => set((state) => ({ undoList: [...state.undoList, dataUrl] })),
  pushToRedoList: (dataUrl) => set((state) => ({ redoList: [...state.redoList, dataUrl] })),
  // Отменить последнее действие
  undo: () => set((state) => {
    const ctx = state.canvas?.getContext('2d');

    if (state.undoList.length === 0) {
      ctx?.clearRect(0, 0, state.canvas?.width || 0, state.canvas?.height || 0);
      return state;
    }

    const newUndoList = [...state.undoList];
    const dataUrl = newUndoList.pop() ?? "";
    // То есть то что мы отменили, мы добавляем в redoList, чтобы потом можно было вернуть это действие обратно.
    // dataUrl - это то что мы отменяем, 
    // а state.canvas?.toDataURL() - это текущее состояние канваса, которое мы добавляем в redoList.
    const newRedoList = [...state.redoList, state.canvas?.toDataURL() ?? ""];
    const img = new Image();
    img.src = dataUrl;
    img.onload = () => {
      // Очищаем канвас перед восстановлением изображения
      ctx?.clearRect(0, 0, state.canvas?.width || 0, state.canvas?.height || 0);
      ctx?.drawImage(img, 0, 0, state.canvas?.width || 0, state.canvas?.height || 0);
    }

    return {
      ...state,
      undoList: newUndoList,
      redoList: newRedoList,
    };
  }),
  redo: () => set((state) => {
    const ctx = state.canvas?.getContext('2d');

    if (state.redoList.length === 0) {
      return state;
    }

    const newRedoList = [...state.redoList];
    const dataUrl = newRedoList.pop() ?? "";
    const newUndoList = [...state.undoList, state.canvas?.toDataURL() ?? ""];
    const img = new Image();
    img.src = dataUrl;
    img.onload = () => {
      // Очищаем канвас перед восстановлением изображения
      ctx?.clearRect(0, 0, state.canvas?.width || 0, state.canvas?.height || 0);
      ctx?.drawImage(img, 0, 0, state.canvas?.width || 0, state.canvas?.height || 0);
    }

    return {
      ...state,
      undoList: newUndoList,
      redoList: newRedoList,
    };
  }),
  setUndoList: (undoList) => set((state) => ({ undoList: [...undoList] })),
  setRedoList: (redoList) => set((state) => ({ redoList: [...redoList] })),
}));