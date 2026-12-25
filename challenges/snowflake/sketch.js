const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const canvasLength = canvas.height = canvas.width = 600;
const canvasColor = canvas.style.backgroundColor = "black";

let deltaTime = 0;
let previousTime = 0;

const centerOfCanvas = new vec2(canvasLength / 2, canvasLength / 2);
const flakeRadius = 50;

const particles = [];

function clearCanvas() {
    ctx.clearRect(0, 0, canvasLength, canvasLength);
    ctx.fillStyle = canvasColor;
    ctx.fillRect(0, 0, canvasLength, canvasLength);
}

function setup() {
    particles.push(
        new Particle(canvasLength, canvasLength / 2)
    );
}

function render(currentTime) {
    // Delta time
    deltaTime = (currentTime - previousTime) / 1000;
    previousTime = currentTime;

    // Render 
    clearCanvas();

    for (let p of particles) {
        p.update(flakeRadius, centerOfCanvas);
        p.draw(ctx);
    }

    requestAnimationFrame(render);
}

// MAIN //
document.addEventListener("DOMContentLoaded", () => {
    setup();
    requestAnimationFrame(render);
});

