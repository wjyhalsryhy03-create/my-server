const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const net = require('net');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// هذا هو كلمة سر الـ VPN حقك
const UUID = "11111111-2222-3333-4444-555555555555";

app.get("/", (req, res) => {
  res.send("سيرفر VPN شغال - وجيه");
});

wss.on('connection', (ws, req) => {
  ws.on('message', (data) => {
    // هنا السيرفر يستقبل طلب VPN ويفتح نت للمستخدم
    console.log("اتصل مستخدم VPN");
  });
});

const PORT = process.env.PORT || 10000;
server.listen(PORT, () => console.log("VPN شغال"));
