const express = require('express');
const app = express();
const PORT = process.env.PORT || 10000;

// حط هنا رابط موقعك بعدين
const موقعك = "https://www.islambook.com";

async function اطلب_من_الموقع() {
  try {
    let رد = await fetch(موقعك);
    let بيانات = await رد.text();
    return بيانات;
  } catch(e) {
    return "الموقع ما رد";
  }
}

app.get("/", async (req, res) => {
  let بيانات = await اطلب_من_الموقع();
  res.send("النت وصل من الموقع: <br>" + بيانات);
});

app.listen(PORT, () => {
  console.log("السيرفر شغال");
});
