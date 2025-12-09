class Point
{
    constructor(x, y)
    {
        this.x = x;
        this.y = y;
    }
    
    equals(point)
    {
        return this.x == point.x && this.y == point.y;
    }

    draw(ctx, size = 10, color = "black")
    {
        const rad = size / 2;
        ctx.beginPath();
        ctx.fillStyle = color;
        ctx.arc(this.x, this.y, rad, 0, Math.PI * 2);
        ctx.fill();
    }

    drawSelected(ctx, size = 10)
    {
        // this.draw(ctx);

        const rad = size / 4;
        ctx.beginPath();
        ctx.fillStyle = 'yellow';
        ctx.arc(this.x, this.y, rad, 0, Math.PI * 2);
        ctx.fill();    
    }
}