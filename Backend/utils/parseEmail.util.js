import Proposal from "../models/proposal.model.js";
import Vendor from "../models/vendor.model.js";
import RFP from "../models/rfp.model.js";
import { openai } from "../config/openai.js";

export const handleVendorEmail = async (email) => {
  const from = email.from.text;
  const body = email.text || email.html;

  const vendor = await Vendor.findOne({ email: from });
  if (!vendor) return;

  const ai = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "Parse vendor proposal email into structured data." },
      { role: "user", content: body }
    ]
  });

  const parsed = JSON.parse(ai.choices[0].message.content);

  await Proposal.create({
    vendor: vendor._id,
    rfp: parsed.rfpId,
    rawEmail: body,
    parsedData: parsed
  });
};
