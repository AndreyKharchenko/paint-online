import { EVENTS } from "../constants/events";
import { FIGURES } from "../constants/figures";
import Tool from "./tool";

export default class Line extends Tool {
    mouseDown: boolean = false;
    startX: number = 0;
    startY: number = 0;
    saved: string = '';

    constructor(canvas: HTMLCanvasElement, socket: WebSocket, sessionid: string) {
        super(canvas, socket, sessionid);
        this.listen();
    }

    listen() {
        this.canvas.onmousedown = this.mouseDownHandler.bind(this);
        this.canvas.onmouseup = this.mouseUpHandler.bind(this);
        this.canvas.onmousemove = this.mouseMoveHandler.bind(this);
    }

    mouseUpHandler(e: MouseEvent) {
        this.mouseDown = false;
        this.socket.send(JSON.stringify({
            event: EVENTS.DRAW,
            data: {
                id: this.sessionid,
                figure: {
                    type: FIGURES.LINE,
                    startX: this.startX,
                    startY: this.startY,
                    endX: e.offsetX,
                    endY: e.offsetY,
                    color: this.ctx?.strokeStyle,
                }
            }
        }))
    }

    mouseDownHandler(e: MouseEvent) {
        this.mouseDown = true;
        
        this.startX = e.offsetX;
        this.startY = e.offsetY;

        this.saved = this.canvas.toDataURL();
    }

    mouseMoveHandler(e: MouseEvent) {
        if(this.mouseDown) {
            this.draw(e.offsetX, e.offsetY);
        }
    }

    draw(x: number, y: number) {
        const img = new Image();
        img.src = this.saved;

        img.onload = async () => {
            // Очищаем канвас
            this.ctx?.clearRect(0, 0, this.canvas.width, this.canvas.height);
            // Восстанавливаем сохраненное изображение
            this.ctx?.drawImage(img, 0, 0, this.canvas.width, this.canvas.height);
            // Рисуем новые линию, состоящую из 2х координат [this.startX, this.startY] и [x, y]
            this.ctx?.beginPath();
            this.ctx?.moveTo(this.startX, this.startY);
            this.ctx?.lineTo(x, y);
            this.ctx?.stroke();
        }
    }

    static staticDraw(ctx: CanvasRenderingContext2D, startX: number, startY: number, endX: number, endY: number, color: string) {
        ctx.strokeStyle = color;
        ctx?.beginPath();
        ctx?.moveTo(startX, startY);
        ctx?.lineTo(endX, endY);
        ctx?.stroke();
    }
}