const express = require('express');
const app = express();
const PORT = process.env.PORT || 10000;

// السيرفر يجيب اي نت تطلبه من خلال موقعك
app.get("/vpn", async (req, res) => {
  // المستخدم يطلب موقع، والسيرفر يجيبه له
  const الموقع_المطلوب = req.query.url || "https://www.islambook.com";
  try {
    let رد = await fetch(الموقع_المطلوب, {
      headers: { "User-Agent": "Mozilla/5.0" }
    });
    let بيانات = await رد.text();
    res.send(بيانات);
  } catch(e) {
    res.send("ما وصل النت");
  }
});

app.listen(PORT, () => console.log("شغال"));
