class Particle {
    constructor(x, y) {
        this.pos = new vec2(x, y);
        this.color = "white"
        this.size = 3;
        this.randomRange = 5;
        this.moving = true;
    }

    isOutsideCanvas(width, height) {
        return (
            this.pos.x > width ||
            this.pos.y > height ||
            this.pos.x < 0 ||
            this.pos.y < 0
        )
    }

    update(flakeRadius, centerPosition, particles) {
        if (this.moving) {
            const dist = distanceBetween(this.pos, centerPosition);
            if (dist > flakeRadius && this.pos.x > centerPosition.x) {
                for (let p of particles) {
                    if (p == this)
                        continue;
                    if (distanceBetween(this.pos, p.pos) < this.size) {
                        this.moving = false;
                        break;
                    }
                }
            } else {
                this.moving = false;
            }

            if (this.moving) {
                const randomY = Math.random() * this.randomRange - this.randomRange / 2;
                this.pos = this.pos.add(new vec2(-1, randomY));
            }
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