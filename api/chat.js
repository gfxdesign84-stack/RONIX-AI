
const { GoogleGenAI } = require("@google/genai");

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "Gemini API key is not configured."
      });
    }

    const message = String(req.body?.message || "").trim();

    if (!message || message.length > 4000) {
      return res.status(400).json({
        error: "Enter a message (maximum 4000 characters)."
      });
    }

    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `You are RONIX AI, the official AI assistant of RONIX.

Company: RONIX
Business: Graphic Design Agency
Services: All Design, Printing and Digital Services
Tagline: Imagine. Create. Inspire.
Theme: Premium White and Orange.

Answer in the same language as the user.
Be friendly, professional and helpful.
Do not invent company details.

User Question:
${message}`
    });

    return res.status(200).json({
      reply: response.text
    });

  } catch (error) {
    console.error("Gemini error:", error.message);

    return res.status(500).json({
      error: "AI request failed. Please try again."
    });
  }
};
