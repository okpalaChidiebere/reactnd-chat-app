const express = require("express");
const http = require("http");
const WebSocket = require("ws"); // https://www.npmjs.com/package/ws

const port = 3000;

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// Handle WebSocket connections
wss.on("connection", (ws) => {
  console.log("Client connected ✅");
  console.log(`Total clients: ${wss.clients.size}`);

  // Handle incoming messages
  ws.on("message", (message, isBinary) => {
    console.log("Received:", message.toString(), "Binary?", isBinary);

    // Broadcast message to all connected clients
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message.toString());
      }
    });
  });

  // Handle connection close
  ws.on("close", () => {
    console.log("Client disconnected ❌");
    console.log(`Total clients: ${wss.clients.size}`);
  });

  // Handle errors
  ws.on("error", (err) => {
    console.error("WebSocket error:", err);
  });
});

// Simple HTTP endpoint
app.get("/", (req, res) => {
  res.send("Hello World!");
});

// Start server
server.listen(port, "0.0.0.0", () => {
  console.log(`Server listening on port ${port}`);
});
