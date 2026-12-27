class Particle {
    constructor(x, y, radius, color) {
        this.pos        = new vec2(x, y);
        this.vel        = new vec2(0, 0);
        this.acc        = new vec2(0, 0);
        this.color      = color;
        this.radius     = radius;
        this.mass       = 1;
        this.locked     = false;
    }

    show(ctx) {
        ctx.beginPath();
        ctx.fillStyle = this.color;
        ctx.arc(this.pos.x, this.pos.y, this.radius, 0, 2 * Math.PI);
        ctx.fill();
    }

    applyForce(force) {
        let f = new vec2(force.x, force.y);
        f = f.divide(this.mass);
        this.acc = this.acc.add(f);
    }

    update() {
        if (!this.locked) {
            this.vel = this.vel.add(this.acc);
            this.pos = this.pos.add(this.vel);
            this.acc = this.acc.multiply(0);
            this.vel = this.vel.multiply(0.99);
        }
    }
};