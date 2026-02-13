const http = require("http");
const WebSocket = require("ws");

// Create HTTP server so Render detects the port
const server = http.createServer((req, res) => {
  res.writeHead(200);
  res.end("Relay is running");
});

// Start HTTP server
const PORT = process.env.PORT || 8080;
server.listen(PORT, () => {
  console.log("Relay HTTP server running on port " + PORT);
});

// Attach WebSocket server to the HTTP server
const wss = new WebSocket.Server({ server });

wss.on("connection", (ws) => {
  console.log("Client connected to relay");

  ws.on("message", (msg) => {
    // Broadcast to all other clients
    for (let client of wss.clients) {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(msg);
      }
    }
  });

  ws.send("Relay connected");
});

console.log("Relay WebSocket server ready");
