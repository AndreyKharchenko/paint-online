import Brush from "../../tools/brush";
import Circle from "../../tools/circle";
import Eraser from "../../tools/eraser";
import Line from "../../tools/line";
import Rect from "../../tools/rect";
import Tool from "../../tools/tool";

export type ToolType = Brush | Rect | Circle | Eraser | Line | Tool;

export type ToolState = {
  tool: ToolType | null;
}

export type ToolActions = {
  setTool: (tool: ToolState['tool']) => void;
  setFillColor: (color: string) => void;
  setStrokeColor: (color: string) => void;
  setLineWidth: (width: number) => void;
}

export type ToolStore = ToolState & ToolActions;