// Setup
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const cL = window.innerWidth < 800 ? 300 : 600; // Canvas Dimensions
canvas.width = canvas.height = cL;
canvas.style.backgroundColor = "black";
let xOff = 0;

function clearCanvas() {
    ctx.clearRect(0, 0, canvasLength, canvasLength);
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, canvasLength, canvasLength);
}

function setup() {

}

function render(currentTime) {
    // Updates    

    // Render 
    clearCanvas();

    requestAnimationFrame(render);
}

// MAIN //
document.addEventListener("DOMContentLoaded", () => {
    setup();
    requestAnimationFrame(render);
});

