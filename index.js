const express = require("express");
const app = express();
const PORT = 4000;

app.use(express.json());

app.post("/webhook", (req, res) => {
  console.log("--- Event received ---");
  console.log("Payload:");
  console.log(JSON.stringify(req.body, null, 2));
  console.log("----------------------");
  res.sendStatus(200);
  console.log("----------------------****✅⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐***---------------------");
});

app.listen(PORT, () => {
  console.log(`Listening on http://localhost:${PORT}/webhook`);
});