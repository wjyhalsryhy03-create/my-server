const express = require('express');
const app = express();

app.get("/", (req, res) => {
  res.send("سيرفر وجيه شغال في Vercel");
});

app.get("/vpn", async (req, res) => {
  const url = req.query.url || "https://www.islambook.com";
  try {
    let r = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0" }
    });
    let t = await r.text();
    res.send(t);
  } catch(e) {
    res.send("خطأ: " + e.message);
  }
});

module.exports = app;
