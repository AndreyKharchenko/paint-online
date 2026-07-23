import { EVENTS } from "../constants/events";
import { FIGURES } from "../constants/figures";
import Tool from "./tool";

export default class Rect extends Tool {
    mouseDown: boolean = false;
    startX: number = 0;
    startY: number = 0;
    width: number = 0;
    height: number = 0;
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
                    type: FIGURES.RECT,
                    x: this.startX,
                    y: this.startY,
                    width: this.width,
                    height: this.height,
                    color: this.ctx?.fillStyle,
                }
            }
        }))
    }

    mouseDownHandler(e: MouseEvent) {
        // console.log('Mouse down');
        this.mouseDown = true;
        this.ctx?.beginPath();
        // Запомниаем начальные координаты клика
        this.startX = e.offsetX;
        this.startY = e.offsetY;
        
        // Сохраняем состояние канваса в виде изображения
        this.saved = this.canvas.toDataURL();
    }

    mouseMoveHandler(e: MouseEvent) {
        if(this.mouseDown) {
            // console.log('mouseMoveHandler');
            let currentX = e.offsetX;
            let currentY = e.offsetY;
            this.width = currentX - this.startX;
            this.height = currentY - this.startY;
            this.draw(this.startX, this.startY, this.width, this.height);
        }
    }

    draw(x: number, y: number, width: number, height: number) {
        const img = new Image();
        // Загружаем сохраненное изображение на канвас перед рисованием нового прямоугольника
        img.src = this.saved;
        img.onload = () => {
            // Очищаем канвас
            this.ctx?.clearRect(0, 0, this.canvas.width, this.canvas.height);
            // Восстанавливаем сохраненное изображение
            this.ctx?.drawImage(img, 0, 0, this.canvas.width, this.canvas.height);
            // Рисуем новый прямоугольник
            // Меняются только параметры x, y, width, height, которые определяют, какой прямоугольник нарисовать поверх этого неизменного снимка.
            this.ctx?.beginPath();
            this.ctx?.rect(x, y, width, height);
            this.ctx?.fill();
            this.ctx?.stroke();
        }
    }

    static staticDraw(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, color: string) {
        ctx.fillStyle = color;
        ctx?.beginPath();
        ctx?.rect(x, y, width, height);
        ctx?.fill();
        ctx?.stroke();
    }
}