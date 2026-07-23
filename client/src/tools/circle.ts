import { EVENTS } from "../constants/events";
import { FIGURES } from "../constants/figures";
import Tool from "./tool";

export default class Circle extends Tool {
    mouseDown: boolean = false;
    startX: number = 0;
    startY: number = 0;
    width: number = 0;
    height: number = 0;
    radius: number = 0;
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

    mouseUpHandler() {
        this.mouseDown = false;
        this.socket.send(JSON.stringify({
            event: EVENTS.DRAW,
            data: {
                id: this.sessionid,
                figure: {
                    type: FIGURES.CIRCLE,
                    x: this.startX,
                    y: this.startY,
                    radius: this.radius,
                    color: this.ctx?.fillStyle,
                }
            }
        }))
    }

    mouseDownHandler(e: MouseEvent) {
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
            let currentX = e.offsetX;
            let currentY = e.offsetY;
            // Представим, что точка первого клика - это центр окружности
            // currentX и currentY - это точка на окружности, которая определяет радиус.
            // Если провести межу ними прямую, то получится прямоугольный треугольник, где высота и ширина - это катеты, а радиус - гипотенуза.
            // Ширина будет первым катетом, а высота - вторым катетом. По теореме Пифагора можно найти радиус окружности.
            this.width = currentX - this.startX; // 1 катет
            this.height = currentY - this.startY; // 2 катет

            // По Теореме Пифагора найдем радиус окружности, который будет равен гипотенузе треугольника.
            this.radius = Math.sqrt(this.width * this.width + this.height * this.height);
            this.draw(this.startX, this.startY, this.radius);
        }
    }

    draw(x: number, y: number, radius: number) {
        const img = new Image();
        // Загружаем сохраненное изображение на канвас перед рисованием нового прямоугольника
        img.src = this.saved;
        img.onload = () => {
            // Очищаем канвас
            this.ctx?.clearRect(0, 0, this.canvas.width, this.canvas.height);
            // Восстанавливаем сохраненное изображение
            this.ctx?.drawImage(img, 0, 0, this.canvas.width, this.canvas.height);
            this.ctx?.beginPath();
            // startAngle = 0 (начальный угол), endAngle = 2 * Math.PI (полная окружность - это 2π радиан), anticlockwise = false
            this.ctx?.arc(x, y, radius, 0, Math.PI*2, false);
            this.ctx?.closePath();
            this.ctx?.fill();
            this.ctx?.stroke();
        }
    }

    static staticDraw(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, color: string) {
        ctx.fillStyle = color;
        ctx?.beginPath();
        // startAngle = 0 (начальный угол), 
        // endAngle = 2 * Math.PI (полная окружность - это 2π радиан), anticlockwise = false
        ctx?.arc(x, y, radius, 0, Math.PI*2, false);
        ctx?.closePath();
        ctx?.fill();
        ctx?.stroke();
    }
}