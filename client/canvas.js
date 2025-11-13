const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth - 100;
canvas.height = window.innerHeight - 150;

let drawing = false;
let brushColor = "#ffffff";
let brushSize = 3;

// UI controls
const colorPicker = document.getElementById("colorPicker");
const brushSlider = document.getElementById("brushSize");

colorPicker.addEventListener("change", (e) => {
    brushColor = e.target.value;
});

brushSlider.addEventListener("input", (e) => {
    brushSize = e.target.value;
});

// Mouse events
canvas.addEventListener("mousedown", () => (drawing = true));
canvas.addEventListener("mouseup", () => (drawing = false));
canvas.addEventListener("mouseleave", () => (drawing = false));

canvas.addEventListener("mousemove", (e) => {
    if (!drawing) return;

    const x = e.offsetX;
    const y = e.offsetY;

    draw(x, y, brushColor, brushSize);
    broadcastDraw(x, y, brushColor, brushSize);
});

function draw(x, y, color, size) {
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
}
