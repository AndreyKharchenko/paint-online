import React, { ChangeEvent } from 'react'
import { useCanvasState, useToolState } from '../store';
import "../styles/toolbar.scss";
import Brush from '../tools/brush';
import Circle from '../tools/circle';
import Eraser from '../tools/eraser';
import Line from '../tools/line';
import Rect from '../tools/rect';

const Toolbar = () => {
  const canvas = useCanvasState((state) => state.canvas);
  const setTool = useToolState((state) => state.setTool);
  const setFillColor = useToolState((state) => state.setFillColor);
  const setStrokeColor = useToolState((state) => state.setStrokeColor);
  const undo = useCanvasState((state) => state.undo);
  const redo = useCanvasState((state) => state.redo);
  const socket = useCanvasState((state) => state.socket);
  const sessionid = useCanvasState((state) => state.sessionid);

  const handleToolClick = (tool: string) => () => {
    if (!canvas || !socket || !sessionid) {
      return;
    }

    switch (tool) {
      case 'brush':
        setTool(new Brush(canvas, socket, sessionid));
        break;
      case 'rect':
        setTool(new Rect(canvas, socket, sessionid));
        break;
      case 'circle':
        setTool(new Circle(canvas, socket, sessionid));
        break;
      case 'eraser':
        setTool(new Eraser(canvas, socket, sessionid));
        break;
      case 'line':
        setTool(new Line(canvas, socket, sessionid));
        break;
      case 'undo':
        undo();
        break;
      case 'redo':
        redo();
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
      <button className="toolbar__btn brush" onClick={handleToolClick('brush')} />
      <button className="toolbar__btn rect" onClick={handleToolClick('rect')} />
      <button className="toolbar__btn circle" onClick={handleToolClick('circle')} />
      <button className="toolbar__btn eraser" onClick={handleToolClick('eraser')} />
      <button className="toolbar__btn line" onClick={handleToolClick('line')} />
      <input type="color" style={{ marginLeft: 10 }} onChange={handleColorChange} />
      <button className="toolbar__btn undo" onClick={handleToolClick('undo')} />
      <button className="toolbar__btn redo" onClick={handleToolClick('redo')} />
      <button className="toolbar__btn save" onClick={handleDownload} />
    </div>
  )
}

export default Toolbar