import RFP from "../models/rfp.model.js";
import { openai } from "../config/openai.js";
import { mailer } from "../config/email.js";

export const createRfp = async (req, res) => {
  try {
    const { prompt } = req.body;

    const ai = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You convert natural text into structured RFP JSON." },
        { role: "user", content: prompt }
      ]
    });

    const structured = JSON.parse(ai.choices[0].message.content);

    const newRfp = await RFP.create({
      title: structured.title || "New RFP",
      description: prompt,
      structuredData: structured
    });

    res.json(newRfp);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
