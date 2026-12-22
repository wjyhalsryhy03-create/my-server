const express = require('express');
const app = express();
const PORT = process.env.PORT || 10000;

app.get("/vpn", async (req, res) => {
  const الموقع_المطلوب = req.query.url || "https://www.islambook.com";
  try {
    let رد = await fetch(الموقع_المطلوب, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        "Accept": "text/html,application/xhtml+xml",
        "Referer": "https://www.google.com/"
      },
      redirect: "follow"
    });
    let بيانات = await رد.text();
    res.send(بيانات);
  } catch(e) {
    res.send("خطأ: " + e.message);
  }
});

app.listen(PORT, () => console.log("شغال"));
