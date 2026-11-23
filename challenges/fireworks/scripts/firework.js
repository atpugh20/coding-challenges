class Firework {
    constructor(canvasWidth, canvasHeight, gravity) {
        this.particle = new Particle(
            Math.floor(Math.random() * canvasWidth),
            canvasHeight,
        );
        this.gravity = gravity;
        this.canvasHeight = canvasHeight;
    }

    update(deltaTime) {
        this.particle.applyForce(this.gravity, deltaTime);
        this.particle.update(deltaTime, this.canvasHeight);
    }

    draw(ctx) {
        this.particle.draw(ctx);
    }
}
