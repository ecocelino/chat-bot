import express from "express";
import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const ALLOWED_USERS = process.env.ALLOWED_USERS.split(",");

app.post("/", async (req, res) => {
  const message = req.body.message?.text || "";
  const senderEmail = req.body.message?.sender?.email || "unknown";

  // Filter who can trigger the bot
  if (!ALLOWED_USERS.includes(senderEmail)) {
    console.log(`Ignoring message from ${senderEmail}`);
    return res.status(200).send();
  }

  console.log(`Message from ${senderEmail}: ${message}`);

  // Simple coded replies
  let reply;
  if (message.toLowerCase().includes("hello")) reply = "Hello 👋";
  else if (message.toLowerCase().includes("status")) reply = "✅ All systems operational.";
  else {
    // Fallback to AI
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: message }],
    });
    reply = completion.choices[0].message.content;
  }

  res.json({ text: reply });
});

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`Bot listening on port ${port}`));
