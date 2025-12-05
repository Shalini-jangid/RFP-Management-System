import Proposal from "../models/proposal.model.js";
import { openai } from "../config/openai.js";

export const compareProposals = async (req, res) => {
  const { rfpId } = req.params;

  const proposals = await Proposal.find({ rfp: rfpId }).populate("vendor");

  const ai = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "Compare proposals and score them." },
      {
        role: "user",
        content: JSON.stringify(proposals.map(p => ({
          vendor: p.vendor.name,
          data: p.parsedData
        })))
      }
    ]
  });

  res.json({
    proposals,
    aiRecommendation: ai.choices[0].message.content
  });
};
