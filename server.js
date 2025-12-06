import express from "express";
import process from "process";

const app = express();
app.use(express.json());
app.use(express.static("public")); // Serve frontend

const OPENAI_KEY = process.env.OPENAI_API_KEY;
if (!OPENAI_KEY) {
  console.error("ERROR: Set OPENAI_API_KEY before starting server.");
  process.exit(1);
}

app.post("/chat", async (req, res) => {
  const { message } = req.body;

  if (!message) return res.status(400).json({ error: "Message is required" });

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENAI_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are a helpful assistant." },
          { role: "user", content: message }
        ]
      })
    });

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || "No reply";

    res.json({ reply });
  } catch (err) {
    res.status(500).json({ error: "Chat request failed" });
  }
});

const PORT = 3000;
app.listen(PORT, () =>
  console.log(`Chatbot running at http://localhost:${3000}`)
);
