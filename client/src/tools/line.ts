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
}