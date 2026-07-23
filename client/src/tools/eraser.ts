import { EVENTS } from "../constants/events";
import { FIGURES } from "../constants/figures";
import Brush from "./brush";

export default class Eraser extends Brush {
    // В JS/TS, если вы не объявляете конструктор в дочернем классе, он создаётся автоматически и неявно 
    // вызывает конструктор родительского класса с теми же аргументами. 
    // Поэтому, если вы не добавляете никакой дополнительной логики в конструктор дочернего класса, его можно опустить.
    /* constructor(canvas: HTMLCanvasElement) {
        super(canvas);
    } */

    mouseMoveHandler(e: MouseEvent) {
        if(this.mouseDown) {
            this.socket.send(JSON.stringify({
                event: EVENTS.DRAW,
                data: {
                    id: this.sessionid,
                    figure: {
                        type: FIGURES.ERASER,
                        x: e.offsetX,
                        y: e.offsetY,
                    }
                }
            }))
        }
    }

    draw(x: number, y: number) {
        if (!this?.ctx) {
            return;
        }

        this.ctx.save();
        this.ctx.strokeStyle = "white"; // Устанавливаем цвет линии в белый, чтобы имитировать стирание
        this.ctx.lineWidth = 10; // Устанавливаем ширину линии, чтобы имитировать размер ластика
        this.ctx.lineTo(x, y);
        this.ctx.stroke();
        this.ctx.restore();
    }

    static draw(ctx: CanvasRenderingContext2D, x: number, y: number) {
        ctx.save();
        ctx.strokeStyle = "white";
        ctx.lineWidth = 10;
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.restore();
    }
}