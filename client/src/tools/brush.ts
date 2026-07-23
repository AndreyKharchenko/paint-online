import { EVENTS } from "../constants/events";
import { FIGURES } from "../constants/figures";
import Tool from "./tool";

export default class Brush extends Tool {
    mouseDown: boolean = false;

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
                    type: FIGURES.FINISH,
                }
            }
        }))
    }

    mouseDownHandler(e: MouseEvent) {
        this.mouseDown = true;
        this.ctx?.beginPath();
        this.ctx?.moveTo(e.offsetX, e.offsetY);
    }

    mouseMoveHandler(e: MouseEvent) {
        if(this.mouseDown) {
            // this.draw(e.offsetX, e.offsetY);
            this.socket.send(JSON.stringify({
                event: EVENTS.DRAW,
                data: {
                    id: this.sessionid,
                    figure: {
                        type: FIGURES.BRUSH,
                        x: e.offsetX,
                        y: e.offsetY,
                        color: this.ctx?.strokeStyle,
                    }
                }
            }))
        }
    }

    static draw(ctx: CanvasRenderingContext2D, x: number, y: number, color: string) {
        ctx.strokeStyle = color;
        ctx?.lineTo(x, y);
        ctx?.stroke();
    }
}