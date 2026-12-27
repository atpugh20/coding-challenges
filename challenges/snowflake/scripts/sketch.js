const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const canvasLength = window.innerWidth < 800 ? 300 : 600; // Canvas Dimensions

canvas.height = canvas.width = canvasLength;
const half = canvasLength / 2;
const canvasColor = canvas.style.backgroundColor = "black";

let deltaTime = 0;
let previousTime = 0;

const centerOfCanvas = new vec2(canvasLength / 2, canvasLength / 2);
const flakeRadius = 6;
const cornerCount = 6;
const angleInterval = (2 * Math.PI) / cornerCount;

let stoppedParticles = [];

function clearCanvas() {
    ctx.clearRect(0, 0, canvasLength, canvasLength);
    ctx.fillStyle = canvasColor;
    ctx.fillRect(0, 0, canvasLength, canvasLength);
    stoppedParticles = [];
}

function getRotatedParticle(angle, particle) {
    const x = particle.pos.x - half;
    const y = particle.pos.y - half;

    let newX = x * Math.cos(angle) - y * Math.sin(angle);
    let newY = x * Math.sin(angle) + y * Math.cos(angle);

    newX += half;
    newY += half;

    const newParticle = new Particle(newX, newY);
    newParticle.moving = false;

    return newParticle;
}

function getFlippedY(particle) {
    let y = particle.pos.y - half;
    y *= -1;
    y += half;
    return y;
}

function render(currentTime) {
    if (stoppedParticles.length < 30000) {
        let current = new Particle(canvasLength, canvasLength / 2);

        while (current.moving) {
            current.update(flakeRadius, centerOfCanvas, stoppedParticles);
        }

        stoppedParticles.push(current);
        let flipped = new Particle(current.pos.x, getFlippedY(current))
        stoppedParticles.push(flipped); 
        
        let angle = 0;
        for (let i = 0; i < cornerCount; i++) {
            stoppedParticles.push(getRotatedParticle(angle, current));
            stoppedParticles.push(getRotatedParticle(angle, flipped));
            angle += angleInterval
        }
    }
    
    // render
    for (const p of stoppedParticles) {
        p.draw(ctx);
    }
    
    requestAnimationFrame(render);
}

// MAIN //
document.addEventListener("DOMContentLoaded", () => {
    requestAnimationFrame(render);
});

