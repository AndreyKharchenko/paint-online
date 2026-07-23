import Tool from "./tool";

export default class Circle extends Tool {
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

    mouseUpHandler() {
        // console.log("mouseUpHandler")
        this.mouseDown = false;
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
            let currentX = e.offsetX;
            let currentY = e.offsetY;
            // Представим, что точка первого клика - это центр окружности
            // currentX и currentY - это точка на окружности, которая определяет радиус.
            // Если провести межу ними прямую, то получится прямоугольный треугольник, где высота и ширина - это катеты, а радиус - гипотенуза.
            // Ширина будет первым катетом, а высота - вторым катетом. По теореме Пифагора можно найти радиус окружности.
            let width = currentX - this.startX; // 1 катет
            let height = currentY - this.startY; // 2 катет

            // По Теореме Пифагора найдем радиус окружности, который будет равен гипотенузе треугольника.
            let radius = Math.sqrt(width * width + height * height);
            this.draw(this.startX, this.startY, radius);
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
}