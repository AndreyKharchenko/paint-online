import { useEffect, useRef, useState } from 'react';
import { Button, Modal, Toast, ToastContainer } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { EVENTS } from '../constants/events';
import { FIGURES } from '../constants/figures';
import { useCanvasState, useToolState } from '../store';
import "../styles/canvas.scss";
import Brush from '../tools/brush';
import Rect from '../tools/rect';
import { DrawEvent, PushUndoEvent, RedoEvent, UndoEvent, WebSocketMessage } from '../types/events';
import axios from "axios";
import Circle from '../tools/circle';
import Eraser from '../tools/eraser';
import Line from '../tools/line';

const Canvas = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const usernameRef = useRef<HTMLInputElement | null>(null);
  const setCanvas = useCanvasState((state) => state.setCanvas);
  const setUsername = useCanvasState((state) => state.setUsername);
  const setSocket = useCanvasState((state) => state.setSocket);
  const setSessionId = useCanvasState((state) => state.setSessionId);
  const socket = useCanvasState((state) => state.socket);
  const username = useCanvasState((state) => state.username);
  const pushToUndoList = useCanvasState((state) => state.pushToUndoList);
  const setUndoList = useCanvasState((state) => state.setUndoList);
  const setRedoList = useCanvasState((state) => state.setRedoList);
  const setTool = useToolState((state) => state.setTool);
  const [modal, setModal] = useState(true);
  const [newUserToast, setNewUserToast] = useState<string | null>(null);
  const params = useParams();

  // Отпустили мышку - сохраняем текущее состояние канваса в undoList
  const handleMouseDown = async () => {
    if (!canvasRef.current) {
      return;
    }

    const currentCanvasDataUrl = canvasRef.current.toDataURL();
    // pushToUndoList(currentCanvasDataUrl);
    socket?.send(JSON.stringify({
      event: EVENTS.PUSH_UNDO,
      data: {
        id: params.id,
        username: username,
        imgDataUrl: currentCanvasDataUrl
      }
    }));
  };

  const handleMouseUp = async () => {
    try {
      if (!canvasRef.current) {
        return;
      }

      const currentCanvasDataUrl = canvasRef.current.toDataURL();
      // Чтобы человек, октрывший сайт по ссылке, получил актуальное состояние, если кто-то уже начала рисовать
      // Отправляем состояние холста на бек перед началом рисования
      await axios.post(`http://localhost:5000/image?id=${params.id}`, {
        img: currentCanvasDataUrl
      });
    } catch (error) {
      console.log(error);
    }
  }

  const handlePushUndo = (data: PushUndoEvent) => {
    const dataUrl = data.imgDataUrl;
    pushToUndoList(dataUrl);
  }

  const handleUndo = (data: UndoEvent) => {
    const undoList = useCanvasState.getState().undoList;
    const redoList = useCanvasState.getState().redoList;
    if (!canvasRef.current) {
      return;
    }

    if (undoList.length === 0) {
      return;
    }

    const ctx = canvasRef.current.getContext('2d');
    const newUndoList = [...undoList];
    const dataUrl = newUndoList.pop() ?? "";
    const newRedoList = [...redoList, canvasRef.current?.toDataURL()];
    setUndoList(newUndoList);
    setRedoList(newRedoList);

    const img = new Image();
    img.src = dataUrl;
    img.onload = () => {
      const canvasWidth = canvasRef.current?.width ?? 0;
      const canvasHeight = canvasRef.current?.height ?? 0;
      // Очищаем канвас перед восстановлением изображения
      ctx?.clearRect(0, 0, canvasWidth, canvasHeight);
      ctx?.drawImage(img, 0, 0, canvasWidth, canvasHeight);
    }
  }

  const handleRedoEvent = (data: RedoEvent) => {
    const undoList = useCanvasState.getState().undoList;
    const redoList = useCanvasState.getState().redoList;

    if (!canvasRef.current) {
      return;
    }

    if (redoList.length === 0) {
      return;
    }

    const ctx = canvasRef.current.getContext('2d');
    const newRedoList = [...redoList];
    const dataUrl = newRedoList.pop() ?? "";
    const newUndoList = [...undoList, canvasRef.current?.toDataURL()];
    setUndoList(newUndoList);
    setRedoList(newRedoList);

    const img = new Image();
    img.src = dataUrl;
    img.onload = () => {
      const canvasWidth = canvasRef.current?.width ?? 0;
      const canvasHeight = canvasRef.current?.height ?? 0;
      // Очищаем канвас перед восстановлением изображения
      ctx?.clearRect(0, 0, canvasWidth, canvasHeight);
      ctx?.drawImage(img, 0, 0, canvasWidth, canvasHeight);
    }
  }
 
  const handleFillCanvas = async () => {
    try {
      if (!canvasRef.current) {
        return;
      }
      const ctx = canvasRef.current.getContext('2d');
      const response = await axios.get(`http://localhost:5000/image?id=${params.id}`);
      const img = new Image();
      img.src = response.data.img;
      img.onload = () => {
        const canvasWidth = canvasRef.current?.width ?? 0;
        const canvasHeight = canvasRef.current?.height ?? 0;
        ctx?.clearRect(0, 0, canvasWidth, canvasHeight);
        ctx?.drawImage(img, 0, 0, canvasWidth, canvasHeight);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleConnect = () => {
    if (!usernameRef.current?.value) {
      return;
    }

    setUsername(usernameRef.current?.value);
    setModal(false);
  }

  const handleDraw = (data: DrawEvent) => {
    const ctx = canvasRef.current?.getContext('2d');
    const figure = data.figure;

    if (!ctx) {
      return;
    }
    
    switch(figure.type) {
      case FIGURES.BRUSH: 
        Brush.draw(ctx, figure.x, figure.y, figure.color);
        break;
      case FIGURES.ERASER: 
        Eraser.draw(ctx, figure.x, figure.y);
        break;
      case FIGURES.RECT:
        Rect.staticDraw(ctx, figure.x, figure.y, figure.width, figure.height, figure.color);
        ctx.beginPath();
        break;
      case FIGURES.CIRCLE:
        Circle.staticDraw(ctx, figure.x, figure.y, figure.radius, figure.color);
        ctx.beginPath();
        break;
      case FIGURES.LINE:
        Line.staticDraw(ctx, figure.startX, figure.startY, figure.endX, figure.endY, figure.color);
        ctx.beginPath();
        break;
      case FIGURES.FINISH:
        // когда кто-то из пользователей отпустил мышку 
        // готовимся рисовать новый элемент (прекращаем процесс рисования и начинамем новый с помощью beginPath())
        ctx.beginPath();
        break;
    }
  }

  useEffect(() => {
    if (username && params?.id && canvasRef.current) {
      const socket = new WebSocket("ws://localhost:5000/");
      setSocket(socket);
      setSessionId(params.id);
      setTool(new Brush(canvasRef.current, socket, params.id));
      socket.onopen = () => {
        socket.send(JSON.stringify({
          event: EVENTS.CONNECTION,
          data: {
            id: params.id,
            username: username,
          }
        }))
      }

      socket.onmessage = (event: MessageEvent) => {
        const msg: WebSocketMessage = JSON.parse(event.data);
        switch(msg.event) {
          case EVENTS.CONNECTION:
            setNewUserToast(`Пользователь ${msg.username} подключился`);
            break;
          case EVENTS.DRAW:
            handleDraw(msg);
            break;
          case EVENTS.PUSH_UNDO:
            handlePushUndo(msg);
            break;
          case EVENTS.UNDO:
            handleUndo(msg);
            break;
          case EVENTS.REDO:
            handleRedoEvent(msg);
            break;
        }
      }
    }
  }, [username]);

  useEffect(() => {
    if (canvasRef.current) {
      setCanvas(canvasRef.current);
      handleFillCanvas();
    }
  }, [setCanvas]);

  return (
    <div className="canvas">
      <Modal show={modal} onHide={() => {}}>
        <Modal.Header >
          <Modal.Title>Введите ваше имя</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <input type="text" ref={usernameRef} />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleConnect}>
              Войти
          </Button>
        </Modal.Footer>
      </Modal>
      <ToastContainer position="middle-end" className="p-3" style={{ zIndex: 1 }}>
        <Toast 
          show={!!newUserToast} 
          onClose={() => setNewUserToast(null)} 
          delay={3000} 
          autohide 
          bg="success"
        >
          <Toast.Header closeButton={false}>Новый пользователь!</Toast.Header>
          <Toast.Body>{newUserToast}</Toast.Body>
        </Toast>
      </ToastContainer>
      <canvas ref={canvasRef} onMouseDown={handleMouseDown} onMouseUp={handleMouseUp} width={600} height={400} />
    </div>
  )
}

export default Canvas
