// Connect to server
const socket = io();

// Send drawing data to server
function broadcastDraw(x, y, color, size) {
    socket.emit("draw", { x, y, color, size });
}

// When some other user draws
socket.on("draw", (data) => {
    draw(data.x, data.y, data.color, data.size);
});
