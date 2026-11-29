class Firework {
    constructor(canvasWidth, canvasHeight, gravity) {
        this.firework = new Particle(
            Math.floor(Math.random() * canvasWidth),
            canvasHeight,
        );

        this.particles = [];

        this.gravity = gravity;
        this.canvasHeight = canvasHeight;
        this.exploded = false;

        this.particleNum = 50;
        this.explodeTime = 1;
        this.explodingFor = 0;
        this.explodeSpread = 1000;

    }

    update(deltaTime) {
        if (this.exploded) {

            this.explodingFor += deltaTime;
            this.firework.alpha *= 0.985;
            if (this.explodingFor > this.explodeTime) {
                this.particles.length = 0;
                this.reset();                
            }
        } else {
            this.firework.applyForce(this.gravity, deltaTime);
            this.firework.update(deltaTime, this.canvasHeight);
        if (this.firework.vel.y >= 0) {
                this.exploded = true;
                this.explode();
            }
        }
        
        for (let p of this.particles) {
            if (this.exploded) {
                p.alpha *= 0.985;
            }
            p.applyForce(this.gravity, deltaTime);
            p.update(deltaTime, this.canvasHeight);
            p.vel = p.vel.multiply(0.95);
        }
    }

    explode() {
        for (let i = 0; i < this.particleNum; i++) {
            let p = new Particle(
                    this.firework.pos.x, 
                    this.firework.pos.y, 
                    this.firework.size, 
                    this.firework.color
                );

            p.setVel(new vec2(
                Math.floor(Math.random() * (this.explodeSpread) - this.explodeSpread / 2),
                Math.floor(Math.random() * (this.explodeSpread) - this.explodeSpread / 2)
            ));
            this.particles.push(p);
        }
    }

    reset() {
        this.exploded = false;
        this.explodingFor = 0;
        const newX = Math.floor(Math.random() * this.canvasHeight);
        const newPos = new vec2(newX, this.canvasHeight);
        this.firework.reset(newPos, this.firework.startingVel);
    }

    respawn() {
        this.explodingFor = 0;
        this.reset();
    }

    draw(ctx) {
        this.firework.draw(ctx);
    }
}
