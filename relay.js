const WebSocket = require("ws");

const wss = new WebSocket.Server({ port: process.env.PORT || 8080 });

wss.on("connection", function (ws) {
  ws.on("message", function (msg) {
    // Relay messages to all connected clients
    wss.clients.forEach(function (client) {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(msg);
      }
    });
  });

  ws.send("Relay connected");
});

console.log("Relay server running");
