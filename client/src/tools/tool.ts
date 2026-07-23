export default class Tool {
    ctx: CanvasRenderingContext2D | null = null;
    constructor(public canvas: HTMLCanvasElement, public socket: WebSocket, public sessionid: string) {
        this.canvas = canvas;
        this.socket = socket;
        this.sessionid = sessionid;
        this.ctx = canvas.getContext('2d');
        this.destroyEvents();
    }

    set fillColor(color: string) {
        if (this.ctx) {
            this.ctx.fillStyle = color;
        }
    }

    set strokeColor(color: string) {
        if (this.ctx) {
            this.ctx.strokeStyle = color;
        }
    }

    set lineWidth(width: number) {
        if (this.ctx) {
            this.ctx.lineWidth = width;
        }
    }

    destroyEvents() {
        this.canvas.onmousedown = null;
        this.canvas.onmouseup = null;
        this.canvas.onmousemove = null;
    }
}