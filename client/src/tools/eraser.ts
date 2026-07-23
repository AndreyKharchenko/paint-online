import Brush from "./brush";

export default class Eraser extends Brush {
    // В JS/TS, если вы не объявляете конструктор в дочернем классе, он создаётся автоматически и неявно 
    // вызывает конструктор родительского класса с теми же аргументами. 
    // Поэтому, если вы не добавляете никакой дополнительной логики в конструктор дочернего класса, его можно опустить.
    /* constructor(canvas: HTMLCanvasElement) {
        super(canvas);
    } */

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
}