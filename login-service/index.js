import "dotenv/config";
import express from "express";

const app = express();
app.use(express.json());

app.post("/login", async (req, res) => {
  const { email } = req.body;

  console.log("Login request received for:", email);

  const targetUrl = process.env.NOTIFICATION_SERVICE_URL || "http://localhost:8000/notify";

  // Fire and forget (do not await)
  fetch(targetUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email,
      type: "LOGIN",
      timestamp: Date.now()
    })
  }).catch(err => {
    console.error("Failed to forward notification to queue:", err.message);
  });

  return res.json({
    message: "Login successful"
  });
});

const port = process.env.LOGIN_SERVICE_PORT || 8001;
app.listen(port, () => {
  console.log(`Login service running on port ${port}`);
});
