class Particle {
    constructor(x, y) {
        this.pos = new vec2(x, y);
        this.color = "white"
        this.size = 5;
    }

    update(flakeRadius, centerPosition) {
        const dist = this.pos.distanceBetween(centerPosition);
        if (dist > flakeRadius) {
            const randomY = Math.random() * 2 - 1;
            this.pos = this.pos.add(new vec2(-1, randomY));
        }
    }

    draw(ctx) {
        ctx.fillStyle = this.color;
        ctx.fillRect(
            this.pos.x + this.size / 2,
            this.pos.y + this.size / 2,
            this.size,
            this.size
        );
    }
}