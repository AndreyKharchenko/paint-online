import { ChangeEvent } from 'react'
import { useCanvasState, useToolState } from '../store';
import "../styles/toolbar.scss";
import Brush from '../tools/brush';
import Circle from '../tools/circle';
import Eraser from '../tools/eraser';
import Line from '../tools/line';
import Rect from '../tools/rect';
import { EVENTS } from '../constants/events';
import { FIGURES } from '../constants/figures';

const Toolbar = () => {
  const canvas = useCanvasState((state) => state.canvas);
  const setTool = useToolState((state) => state.setTool);
  const setFillColor = useToolState((state) => state.setFillColor);
  const setStrokeColor = useToolState((state) => state.setStrokeColor);
  const socket = useCanvasState((state) => state.socket);
  const sessionid = useCanvasState((state) => state.sessionid);
  const username = useCanvasState((state) => state.username);

  const handleUndoClick = () => {
    socket?.send(JSON.stringify({
      event: EVENTS.UNDO,
      data: {
        id: sessionid,
        username: username,
      }
    }));
  }

  const handleRedoClick = () => {
    socket?.send(JSON.stringify({
      event: EVENTS.REDO,
      data: {
        id: sessionid,
        username: username,
      }
    }));
  }

  const handleToolClick = (tool: string) => () => {
    if (!canvas || !socket || !sessionid) {
      return;
    }

    switch (tool) {
      case FIGURES.BRUSH:
        setTool(new Brush(canvas, socket, sessionid));
        break;
      case FIGURES.RECT:
        setTool(new Rect(canvas, socket, sessionid));
        break;
      case FIGURES.CIRCLE:
        setTool(new Circle(canvas, socket, sessionid));
        break;
      case FIGURES.ERASER:
        setTool(new Eraser(canvas, socket, sessionid));
        break;
      case FIGURES.LINE:
        setTool(new Line(canvas, socket, sessionid));
        break;
      case EVENTS.UNDO:
        handleUndoClick();
        break;
      case EVENTS.REDO:
        handleRedoClick();
        break;
      default:
        break;
    }
  };

  const handleColorChange = (e: ChangeEvent<HTMLInputElement>) => {
    const color = e.target.value;
    setFillColor(color);
    setStrokeColor(color);
  };

  const handleDownload = () => {
    if (!canvas || !sessionid) {
      return;
    }

    const dataUrl = canvas?.toDataURL();
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `${sessionid}.jpg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="toolbar">
      <button className="toolbar__btn brush" onClick={handleToolClick(FIGURES.BRUSH)} />
      <button className="toolbar__btn rect" onClick={handleToolClick(FIGURES.RECT)} />
      <button className="toolbar__btn circle" onClick={handleToolClick(FIGURES.CIRCLE)} />
      <button className="toolbar__btn eraser" onClick={handleToolClick(FIGURES.ERASER)} />
      <button className="toolbar__btn line" onClick={handleToolClick(FIGURES.LINE)} />
      <input type="color" style={{ marginLeft: 10 }} onChange={handleColorChange} />
      <button className="toolbar__btn undo" onClick={handleToolClick(EVENTS.UNDO)} />
      <button className="toolbar__btn redo" onClick={handleToolClick(EVENTS.REDO)} />
      <button className="toolbar__btn save" onClick={handleDownload} />
    </div>
  )
}

export default Toolbar