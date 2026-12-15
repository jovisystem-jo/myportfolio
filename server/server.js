import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json({ limit: "20kb" }));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "Portfolio API is running." });
});

app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body || {};
  if (![name, email, message].every(value => typeof value === "string" && value.trim())) {
    return res.status(400).json({ message: "Please complete all fields." });
  }
  const emailLooksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  if (!emailLooksValid) return res.status(400).json({ message: "Please enter a valid email address." });
  if (name.length > 100 || email.length > 254 || message.length > 5000) {
    return res.status(400).json({ message: "One or more fields exceed the allowed length." });
  }

  // Demo behavior: logs the message on the server. Add an email provider or database for production.
  console.log("New portfolio contact message:", {
    name: name.trim(),
    email: email.trim(),
    message: message.trim(),
    receivedAt: new Date().toISOString()
  });

  return res.status(201).json({ message: "Your message has been received." });
});

app.listen(PORT, () => console.log(`Portfolio API listening on http://localhost:${PORT}`));
