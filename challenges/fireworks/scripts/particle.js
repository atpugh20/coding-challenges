const colors = [
    "white",
    "red",
    "blue",
    "purple",
    "green",
    "pink",
    "yellow",
    "cyan",
];

class Particle {
    constructor(x = 0, y = 0, size = 3, color = colors[Math.floor(Math.random() * colors.length)]) {
        // Position data
        this.pos = new vec2(x, y);
        this.vel = new vec2(
            Math.floor(Math.random() * 200) - 100,
            Math.floor(Math.random() * -600) - 200,
        );
        this.acc = new vec2(0, 0);

        // reset
        this.startingVel = this.vel;

        // Tracking the trail
        this.previousPositions = [];

        // Visual Data
        this.size = size;
        this.color = color;
        this.trailLength = 100;

        this.alpha = 0.5;
    }

    update(deltaTime, canvasHeight) {
        this.previousPositions.push(this.pos);
        if (this.previousPositions.length > this.trailLength) {
            this.previousPositions = this.previousPositions.slice(1);
        }

        this.vel = this.vel.add(this.acc.multiply(deltaTime));
        this.pos = this.pos.add(this.vel.multiply(deltaTime));
        this.acc = this.acc.multiply(0);
    }

    applyForce(force, deltaTime) {
        this.acc = this.acc.add(force);
    }

    draw(ctx) {
        const halfSize = this.size / 2;

        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.alpha;
        ctx.fillRect(
            this.pos.x - halfSize,
            this.pos.y - halfSize,
            this.size,
            this.size,
        );

        ctx.globalAlpha = this.alpha / 2;

        for (let prev of this.previousPositions) {
            ctx.fillRect(
                prev.x - halfSize / 2,
                prev.y - halfSize / 2,
                this.size / 2,
                this.size / 2,
            );
        }
    }

    setPos(vec) {
        this.pos.x = vec.x;
        this.pos.y = vec.y;
    }

    setVel(vec) {
        this.vel.x = vec.x;
        this.vel.y = vec.y;
    }

    setAcc(vec) {
        this.acc.x = vec.x;
        this.acc.y = vec.y;
    }

    reset(newPos, newVel) {
        this.previousPositions = [];
        this.alpha = 1;
        this.setPos(newPos);
        this.setVel(newVel);
        this.color = colors[Math.floor(Math.random() * colors.length)];
    }
}
