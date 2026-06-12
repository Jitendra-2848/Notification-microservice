import "dotenv/config";
import express from "express";
import { initKafka, sendToQueue } from "./config/producer.js";

const app = express();
app.use(express.json());

await initKafka();

app.post("/notify", async (req, res) => {
  await sendToQueue(req.body);

  return res.json({
    message: "Queued successfully"
  });
});

const port = process.env.NOTIFICATION_SERVICE_PORT || 8000;
app.listen(port, () => {
  console.log(`Notification API running on port ${port}`);
});
