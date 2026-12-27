const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const backgroundColor = (canvas.style.backgroundColor = "black");

const canvasLength = (canvas.width = canvas.height = 600);
const fireworks = [];

let deltaTime = 0;
let previousTime = 0;

const g = new vec2(0, 500);
const fireworkCount = 8;

function clearCanvas() {
    ctx.clearRect(0, 0, canvasLength, canvasLength);
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, canvasLength, canvasLength);
}

function setup() {
    for (let i = 0; i < fireworkCount; i++) {
        fireworks.push(new Firework(canvasLength, canvasLength, g));
    }
}

function render(currentTime) {
    // Delta time
    deltaTime = (currentTime - previousTime) / 1000;
    previousTime = currentTime;

    // Rendering
    clearCanvas();

    for (let firework of fireworks) {
        firework.update(deltaTime);

        // Update position of each explosion particle
        for (let p of firework.particles) {
            p.update(deltaTime);
            p.draw(ctx);
        }

        firework.draw(ctx);
    }

    requestAnimationFrame(render);
}

// MAIN //
document.addEventListener("DOMContentLoaded", () => {
    setup();
    requestAnimationFrame(render);
});
