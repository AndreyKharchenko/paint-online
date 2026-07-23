import { create } from 'zustand'
import { ToolStore } from './types';

export const useToolState = create<ToolStore>()((set) => ({
  tool: null,
  setTool: (tool) => set(() => ({ tool: tool })),
  setFillColor: (color) => set((state) => {
    if (state.tool) {
      // Вызывем сеттер fillColor на текущем инструменте, если он существует
      state.tool.fillColor = color;
    }
    return state;
  }),
  setStrokeColor: (color) => set((state) => {
    if (state.tool) {
      state.tool.strokeColor = color;
    }
    return state;
  }),
  setLineWidth: (width) => set((state) => {
    if (state.tool) {
      state.tool.lineWidth = width;
    }
    return state;
  })
}));